import { useState, useMemo, useRef } from "react";
import { trpc } from "@/lib/trpc";
import { Link, useLocation } from "wouter";
import { LOGO_URL } from "@/lib/logo";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";
import {
  FileText,
  BookOpen,
  Lightbulb,
  PenTool,
  Download,
  ArrowRight,
  Loader2,
  Search,
  Video,
  FileImage,
  Play,
  Plus,
  Pencil,
  Trash2,
  Upload,
  X,
  Eye,
  EyeOff,
  Image,
  Award,
  Star,
  Clock,
} from "lucide-react";

const CATEGORIES = [
  { value: "all", label: "All Resources", icon: BookOpen },
  { value: "whitepaper", label: "Whitepapers", icon: FileText },
  { value: "case_study", label: "Case Studies", icon: Lightbulb },
  { value: "guide", label: "Guides", icon: BookOpen },
  { value: "blog_post", label: "Blog Posts", icon: PenTool },
] as const;

const CONTENT_TYPES = [
  { value: "writeup", label: "WriteUp", description: "Rich text article with markdown" },
  { value: "post", label: "Post", description: "Short-form blog post" },
  { value: "demo", label: "Demo", description: "Video demo or walkthrough" },
  { value: "video", label: "Video", description: "Video content" },
  { value: "infographic", label: "Infographic", description: "Visual infographic or image" },
  { value: "whitepaper", label: "Whitepaper/PDF", description: "Downloadable PDF document" },
] as const;

type Category = "whitepaper" | "case_study" | "guide" | "blog_post";
type ContentType = "writeup" | "post" | "demo" | "video" | "infographic" | "whitepaper";

const categoryColors: Record<string, string> = {
  whitepaper: "bg-blue-100 text-blue-800",
  case_study: "bg-green-100 text-green-800",
  guide: "bg-purple-100 text-purple-800",
  blog_post: "bg-orange-100 text-orange-800",
};

const contentTypeIcons: Record<string, typeof FileText> = {
  writeup: BookOpen,
  post: PenTool,
  demo: Play,
  video: Video,
  infographic: FileImage,
  whitepaper: FileText,
};

const contentTypeLabels: Record<string, string> = {
  writeup: "WriteUp",
  post: "Post",
  demo: "Demo",
  video: "Video",
  infographic: "Infographic",
  whitepaper: "PDF",
};

/**
 * Estimate reading time based on content length.
 * Average reading speed: ~200 words per minute.
 * Falls back to description length with a minimum of 2 min.
 */
function estimateReadingTime(
  content: string | null | undefined,
  description: string | null | undefined,
  contentType: string
): string {
  // Video/demo types show watch time instead
  if (contentType === "video" || contentType === "demo") {
    return "Watch";
  }

  const text = content || description || "";
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(2, Math.ceil(wordCount / 200));

  // Cap at reasonable reading times based on content type
  if (contentType === "whitepaper") {
    return `${Math.max(5, minutes)} min read`;
  }
  if (contentType === "infographic") {
    return "2 min view";
  }

  return `${minutes} min read`;
}

function getAcceptedFileTypes(contentType: string): string {
  switch (contentType) {
    case "video":
    case "demo":
      return ".mp4,.webm,.mov,.avi";
    case "infographic":
      return "image/*";
    case "whitepaper":
      return ".pdf,.doc,.docx,.pptx";
    default:
      return ".pdf,.doc,.docx,.mp4,.webm,.pptx,image/*";
  }
}

export default function Resources() {
  const { isAuthenticated: oauthAuth, logout: oauthLogout } = useAuth();
  const [, setLocation] = useLocation();

  // Simple login state from sessionStorage (non-OAuth)
  const [simpleAuth, setSimpleAuth] = useState(() => {
    return !!sessionStorage.getItem("kritrim_admin_token");
  });

  const isAdmin = oauthAuth || simpleAuth;

  const handleLogout = () => {
    if (simpleAuth) {
      sessionStorage.removeItem("kritrim_admin_token");
      sessionStorage.removeItem("kritrim_user");
      setSimpleAuth(false);
    } else {
      oauthLogout();
    }
  };

  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Modal states
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    content: "",
    category: "whitepaper" as Category,
    contentType: "writeup" as ContentType,
    status: "published" as "draft" | "published",
    author: "",
    tags: "",
    isFeatured: false,
  });
  const [uploadingFile, setUploadingFile] = useState<number | null>(null);
  const [uploadingThumb, setUploadingThumb] = useState<number | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const thumbInputRef = useRef<HTMLInputElement | null>(null);
  const cardFileRefs = useRef<Record<number, HTMLInputElement | null>>({});
  const cardThumbRefs = useRef<Record<number, HTMLInputElement | null>>({});

  const utils = trpc.useUtils();

  // Use listAll for admin, listPublished for public
  const { data: adminResources, isLoading: adminLoading } = trpc.resources.listAll.useQuery(
    undefined,
    { enabled: isAdmin }
  );
  const { data: publicResources, isLoading: publicLoading } = trpc.resources.listPublished.useQuery(
    { category: activeCategory === "all" ? undefined : activeCategory },
    { enabled: !isAdmin }
  );

  const resources = isAdmin ? adminResources : publicResources;
  const isLoading = isAdmin ? adminLoading : publicLoading;

  const filteredResources = useMemo(() => {
    if (!resources) return [];
    let filtered = resources;

    // For admin view, filter by category client-side
    if (isAdmin && activeCategory !== "all") {
      filtered = filtered.filter((r) => r.category === activeCategory);
    }

    if (!searchQuery.trim()) return filtered;
    const query = searchQuery.toLowerCase();
    return filtered.filter(
      (r) =>
        r.title.toLowerCase().includes(query) ||
        r.description.toLowerCase().includes(query) ||
        (r.tags && r.tags.toLowerCase().includes(query)) ||
        (r.author && r.author.toLowerCase().includes(query))
    );
  }, [resources, searchQuery, activeCategory, isAdmin]);

  // Mutations
  const createMutation = trpc.resources.create.useMutation({
    onSuccess: () => {
      toast.success("Resource created successfully!");
      utils.resources.listAll.invalidate();
      utils.resources.listPublished.invalidate();
      resetForm();
    },
    onError: (err) => toast.error(err.message),
  });

  const updateMutation = trpc.resources.update.useMutation({
    onSuccess: () => {
      toast.success("Resource updated successfully!");
      utils.resources.listAll.invalidate();
      utils.resources.listPublished.invalidate();
      resetForm();
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteMutation = trpc.resources.delete.useMutation({
    onSuccess: () => {
      toast.success("Resource deleted!");
      utils.resources.listAll.invalidate();
      utils.resources.listPublished.invalidate();
      setDeleteConfirmId(null);
    },
    onError: (err) => toast.error(err.message),
  });

  const uploadFileMutation = trpc.resources.uploadFile.useMutation({
    onSuccess: () => {
      toast.success("File uploaded successfully!");
      utils.resources.listAll.invalidate();
      utils.resources.listPublished.invalidate();
    },
    onError: (err) => toast.error(`Upload failed: ${err.message}`),
  });

  const resetForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      title: "",
      description: "",
      content: "",
      category: "whitepaper",
      contentType: "writeup",
      status: "published",
      author: "",
      tags: "",
      isFeatured: false,
    });
  };

  const handleEdit = (resource: NonNullable<typeof resources>[number]) => {
    setEditingId(resource.id);
    setFormData({
      title: resource.title,
      description: resource.description,
      content: resource.content || "",
      category: resource.category as Category,
      contentType: (resource.contentType || "writeup") as ContentType,
      status: resource.status as "draft" | "published",
      author: resource.author || "",
      tags: resource.tags || "",
      isFeatured: (resource as any).isFeatured || false,
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateMutation.mutate({ id: editingId, ...formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    resourceId: number,
    fileType: "file" | "thumbnail"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 16 * 1024 * 1024) {
      toast.error("File size must be under 16MB");
      return;
    }

    if (fileType === "file") setUploadingFile(resourceId);
    else setUploadingThumb(resourceId);

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = (reader.result as string).split(",")[1];
        await uploadFileMutation.mutateAsync({
          resourceId,
          fileType,
          fileName: file.name,
          contentType: file.type,
          fileData: base64,
        });
        setUploadingFile(null);
        setUploadingThumb(null);
      };
      reader.onerror = () => {
        toast.error("Failed to read file");
        setUploadingFile(null);
        setUploadingThumb(null);
      };
      reader.readAsDataURL(file);
    } catch {
      setUploadingFile(null);
      setUploadingThumb(null);
    }
  };

  const getCtaText = (contentType: string | null) => {
    switch (contentType) {
      case "video":
      case "demo":
        return "WATCH NOW";
      case "infographic":
        return "VIEW";
      case "whitepaper":
        return "DOWNLOAD";
      default:
        return "READ MORE";
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-gray-50 border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 py-6 sm:py-8">
          <div className="flex justify-between items-center mb-6 sm:mb-8">
            <Link href="/" className="flex items-center gap-3">
              <img src={LOGO_URL} alt="KriTrim-ai" className="h-10 w-10 sm:h-12 sm:w-12 object-contain" />
              <span className="text-xs font-bold tracking-widest text-gray-900">KRITRIM.AI</span>
            </Link>
            <nav className="flex gap-4 sm:gap-8 lg:gap-12 items-center">
              <Link href="/about" className="text-xs font-bold tracking-widest text-gray-900 hover:text-gray-600">
                ABOUT US
              </Link>
              <Link href="/resources" className="text-xs font-bold tracking-widest text-gray-900 hover:text-gray-600 border-b-2 border-gray-900 pb-1">
                RESOURCES
              </Link>
              {isAdmin ? (
                <button className="text-xs font-bold tracking-widest text-gray-900 hover:text-gray-600" onClick={handleLogout}>
                  LOGOUT
                </button>
              ) : (
                <Link href="/login" className="text-xs font-bold tracking-widest text-gray-900 hover:text-gray-600">
                  LOGIN
                </Link>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gray-50 border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 py-12 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6 text-gray-900 tracking-tight">
                Resources & Insights
              </h1>
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mb-8">
                Explore our collection of whitepapers, case studies, guides, demos, videos, and thought leadership
                articles on AI transformation for enterprises and MSMEs.
              </p>

              {/* Search */}
              <div className="relative max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search resources..."
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent bg-white"
                />
              </div>
            </div>

            {/* Admin: Add Resource button */}
            {isAdmin && (
              <button
                onClick={() => {
                  resetForm();
                  setShowForm(true);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="flex items-center gap-2 px-5 py-3 bg-gray-900 text-white text-sm font-bold tracking-wide rounded-md hover:bg-gray-800 transition-colors shrink-0"
              >
                <Plus className="w-4 h-4" />
                ADD RESOURCE
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Admin: Create/Edit Form Modal */}
      {isAdmin && showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-4 pt-12 overflow-y-auto">
          <div className="bg-white rounded-lg w-full max-w-2xl shadow-2xl relative">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">
                {editingId ? "Edit Resource" : "Create New Resource"}
              </h2>
              <button onClick={resetForm} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
              {/* Title */}
              <div>
                <label className="block text-xs font-bold tracking-widest text-gray-600 mb-2">TITLE</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="Enter resource title"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Content Type */}
                <div>
                  <label className="block text-xs font-bold tracking-widest text-gray-600 mb-2">CONTENT TYPE</label>
                  <select
                    value={formData.contentType}
                    onChange={(e) => setFormData({ ...formData, contentType: e.target.value as ContentType })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent bg-white"
                  >
                    {CONTENT_TYPES.map((ct) => (
                      <option key={ct.value} value={ct.value}>
                        {ct.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Category */}
                <div>
                  <label className="block text-xs font-bold tracking-widest text-gray-600 mb-2">CATEGORY</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent bg-white"
                  >
                    {CATEGORIES.filter((c) => c.value !== "all").map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-xs font-bold tracking-widest text-gray-600 mb-2">STATUS</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as "draft" | "published" })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent bg-white"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>

                {/* Author */}
                <div>
                  <label className="block text-xs font-bold tracking-widest text-gray-600 mb-2">AUTHOR</label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                    placeholder="Author name"
                  />
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-xs font-bold tracking-widest text-gray-600 mb-2">TAGS (COMMA-SEPARATED)</label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  placeholder="ai, strategy, consulting, automation"
                />
              </div>

              {/* Editor's Pick Toggle */}
              <div className="flex items-center gap-3">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isFeatured}
                    onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-gray-900 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
                </label>
                <div>
                  <span className="text-xs font-bold tracking-widest text-gray-600">EDITOR'S PICK</span>
                  <p className="text-xs text-gray-500 mt-0.5">Feature this article at the top with a golden badge</p>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold tracking-widest text-gray-600 mb-2">DESCRIPTION</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  rows={3}
                  placeholder="Brief description for listing cards and SEO"
                  required
                />
              </div>

              {/* Content - Only for writeup/post */}
              {(formData.contentType === "writeup" || formData.contentType === "post") && (
                <div>
                  <label className="block text-xs font-bold tracking-widest text-gray-600 mb-2">
                    CONTENT (MARKDOWN SUPPORTED)
                  </label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent font-mono"
                    rows={10}
                    placeholder="Full article content in Markdown format..."
                  />
                </div>
              )}

              {/* Hint for file-based content types */}
              {(formData.contentType === "video" ||
                formData.contentType === "demo" ||
                formData.contentType === "infographic" ||
                formData.contentType === "whitepaper") && (
                <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                  <p className="text-sm text-blue-800">
                    After creating this resource, use the upload buttons on the card to attach the{" "}
                    {formData.contentType === "video" || formData.contentType === "demo"
                      ? "video file (.mp4, .webm)"
                      : formData.contentType === "infographic"
                        ? "infographic image"
                        : "PDF or document file"}
                    {" "}and a thumbnail image.
                  </p>
                </div>
              )}

              {/* Form Actions */}
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={createMutation.isPending || updateMutation.isPending}
                  className="px-6 py-3 bg-gray-900 text-white text-sm font-bold tracking-wide rounded-md hover:bg-gray-800 transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                  {(createMutation.isPending || updateMutation.isPending) && (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  )}
                  {editingId ? "UPDATE RESOURCE" : "CREATE RESOURCE"}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-3 border border-gray-300 text-gray-700 text-sm font-bold tracking-wide rounded-md hover:bg-gray-50 transition-colors"
                >
                  CANCEL
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-sm shadow-2xl p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Delete Resource?</h3>
            <p className="text-sm text-gray-600 mb-6">
              This will permanently remove the resource and its associated files. This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteMutation.mutate({ id: deleteConfirmId });
                }}
                disabled={deleteMutation.isPending}
                className="px-4 py-2 bg-red-600 text-white text-sm font-bold rounded-md hover:bg-red-700 transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {deleteMutation.isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Category Filters */}
      <section className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="flex gap-1 overflow-x-auto py-3 -mx-2 px-2 scrollbar-hide">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`flex items-center gap-2 px-4 py-2 text-xs font-bold tracking-wider rounded-md whitespace-nowrap transition-colors ${
                    activeCategory === cat.value
                      ? "bg-gray-900 text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {cat.label.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
            </div>
          ) : filteredResources.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource) => {
                const ContentIcon = contentTypeIcons[resource.contentType || "writeup"] || FileText;
                const contentLabel = contentTypeLabels[resource.contentType || "writeup"] || "Article";
                const ctaText = getCtaText(resource.contentType);
                const isDraft = resource.status === "draft";

                return (
                  <div key={resource.id} className="group relative">
                    <Link
                      href={`/resources/${resource.slug}`}
                      className="block"
                    >
                      <article className={`bg-white border rounded-lg overflow-hidden hover:border-gray-400 hover:shadow-lg transition-all h-full flex flex-col ${isDraft ? "border-yellow-300 border-2" : "border-gray-200"}`}>
                        {/* Thumbnail */}
                        <div className="relative">
                          {resource.thumbnailUrl ? (
                            <div className="aspect-video bg-gray-100 overflow-hidden">
                              <img
                                src={resource.thumbnailUrl}
                                alt={resource.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              {/* Play overlay for video/demo */}
                              {(resource.contentType === "video" || resource.contentType === "demo") && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                                  <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                                    <Play className="w-6 h-6 text-gray-900 ml-1" />
                                  </div>
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="aspect-video bg-gray-100 flex items-center justify-center">
                              <ContentIcon className="w-12 h-12 text-gray-300" />
                              {(resource.contentType === "video" || resource.contentType === "demo") && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <div className="w-14 h-14 bg-gray-200 rounded-full flex items-center justify-center">
                                    <Play className="w-6 h-6 text-gray-500 ml-1" />
                                  </div>
                                </div>
                              )}
                            </div>
                          )}

                          {/* Draft badge */}
                          {isDraft && (
                            <div className="absolute top-2 left-2 px-2 py-1 bg-yellow-400 text-yellow-900 text-xs font-bold rounded">
                              DRAFT
                            </div>
                          )}

                          {/* Editor's Pick badge */}
                          {(resource as any).isFeatured && !isDraft && (
                            <div className="absolute top-2 left-2 flex items-center gap-1 px-2.5 py-1 bg-amber-500 text-white text-xs font-bold rounded shadow-md">
                              <Star className="w-3 h-3 fill-current" />
                              EDITOR'S PICK
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="p-6 flex-1 flex flex-col">
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span
                              className={`px-2 py-0.5 text-xs font-bold rounded ${
                                categoryColors[resource.category] || "bg-gray-100 text-gray-600"
                              }`}
                            >
                              {resource.category.replace("_", " ").toUpperCase()}
                            </span>
                            <span className="flex items-center gap-1 px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-600 rounded">
                              <ContentIcon className="w-3 h-3" />
                              {contentLabel}
                            </span>
                            {resource.fileUrl && (
                              <span className="flex items-center gap-1 text-xs text-gray-500">
                                <Download className="w-3 h-3" />
                                Downloadable
                              </span>
                            )}
                          </div>

                          <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-gray-600 transition-colors line-clamp-2">
                            {resource.title}
                          </h3>

                          <p className="text-sm text-gray-600 mb-4 line-clamp-3 flex-1">
                            {resource.description}
                          </p>

                          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                            <div className="text-xs text-gray-500 flex items-center gap-1 flex-wrap">
                              {resource.author && <span>{resource.author}</span>}
                              {resource.author && resource.publishedAt && <span> · </span>}
                              {resource.publishedAt && (
                                <span>
                                  {new Date(resource.publishedAt).toLocaleDateString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                  })}
                                </span>
                              )}
                              <span className="flex items-center gap-0.5 text-gray-400">
                                <span>·</span>
                                <Clock className="w-3 h-3" />
                                <span>{estimateReadingTime(resource.content, resource.description, resource.contentType)}</span>
                              </span>
                            </div>
                            <span className="text-xs font-bold text-gray-900 flex items-center gap-1 group-hover:gap-2 transition-all">
                              {ctaText} <ArrowRight className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      </article>
                    </Link>

                    {/* Admin overlay buttons */}
                    {isAdmin && (
                      <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                        {/* Upload File */}
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            cardFileRefs.current[resource.id]?.click();
                          }}
                          className="p-2 bg-white/95 rounded-full shadow-md hover:bg-blue-50 transition-colors"
                          title="Upload file"
                        >
                          {uploadingFile === resource.id ? (
                            <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                          ) : (
                            <Upload className="w-4 h-4 text-blue-600" />
                          )}
                        </button>
                        <input
                          ref={(el) => { cardFileRefs.current[resource.id] = el; }}
                          type="file"
                          className="hidden"
                          accept={getAcceptedFileTypes(resource.contentType || "writeup")}
                          onChange={(e) => {
                            handleFileUpload(e, resource.id, "file");
                            e.target.value = "";
                          }}
                        />

                        {/* Upload Thumbnail */}
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            cardThumbRefs.current[resource.id]?.click();
                          }}
                          className="p-2 bg-white/95 rounded-full shadow-md hover:bg-purple-50 transition-colors"
                          title="Upload thumbnail"
                        >
                          {uploadingThumb === resource.id ? (
                            <Loader2 className="w-4 h-4 animate-spin text-purple-600" />
                          ) : (
                            <Image className="w-4 h-4 text-purple-600" />
                          )}
                        </button>
                        <input
                          ref={(el) => { cardThumbRefs.current[resource.id] = el; }}
                          type="file"
                          className="hidden"
                          accept="image/*"
                          onChange={(e) => {
                            handleFileUpload(e, resource.id, "thumbnail");
                            e.target.value = "";
                          }}
                        />

                        {/* Toggle Publish/Draft */}
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            updateMutation.mutate({
                              id: resource.id,
                              status: resource.status === "published" ? "draft" : "published",
                            });
                          }}
                          className="p-2 bg-white/95 rounded-full shadow-md hover:bg-yellow-50 transition-colors"
                          title={resource.status === "published" ? "Unpublish" : "Publish"}
                        >
                          {resource.status === "published" ? (
                            <EyeOff className="w-4 h-4 text-yellow-600" />
                          ) : (
                            <Eye className="w-4 h-4 text-green-600" />
                          )}
                        </button>

                        {/* Edit */}
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleEdit(resource);
                          }}
                          className="p-2 bg-white/95 rounded-full shadow-md hover:bg-blue-50 transition-colors"
                          title="Edit resource"
                        >
                          <Pencil className="w-4 h-4 text-blue-600" />
                        </button>

                        {/* Delete */}
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setDeleteConfirmId(resource.id);
                          }}
                          className="p-2 bg-white/95 rounded-full shadow-md hover:bg-red-50 transition-colors"
                          title="Delete resource"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {searchQuery ? "No matching resources" : "No resources available yet"}
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                {searchQuery
                  ? "Try adjusting your search query or category filter."
                  : isAdmin
                    ? "Create your first resource to start building your content library."
                    : "Check back soon for new content."}
              </p>
              {isAdmin && !searchQuery && (
                <button
                  onClick={() => {
                    resetForm();
                    setShowForm(true);
                  }}
                  className="px-6 py-3 bg-gray-900 text-white text-sm font-bold tracking-wide rounded-md hover:bg-gray-800 transition-colors"
                >
                  CREATE FIRST RESOURCE
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div>
              <h3 className="text-xs font-bold tracking-widest mb-2">KRITRIM.AI</h3>
              <p className="text-xs text-gray-500">Affordable, low-risk AI Pilots & PoCs for MSMEs</p>
            </div>
            <p className="text-xs text-gray-500">© Copyrights 2026 Kritrim-ai. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
