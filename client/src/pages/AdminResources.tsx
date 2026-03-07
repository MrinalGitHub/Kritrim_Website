import { useState, useRef } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Link } from "wouter";
import { LOGO_URL } from "@/lib/logo";
import { Streamdown } from "streamdown";
import {
  Plus,
  Pencil,
  Trash2,
  Upload,
  Eye,
  EyeOff,
  FileText,
  Image,
  ArrowLeft,
  Download,
  ExternalLink,
  Copy,
  Loader2,
  Video,
  FileImage,
  BookOpen,
  Play,
  X,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const CATEGORIES = [
  { value: "whitepaper", label: "Whitepaper" },
  { value: "case_study", label: "Case Study" },
  { value: "guide", label: "Guide" },
  { value: "blog_post", label: "Blog Post" },
] as const;

const CONTENT_TYPES = [
  { value: "writeup", label: "WriteUp", icon: BookOpen, description: "Rich text article with markdown" },
  { value: "post", label: "Post", icon: FileText, description: "Short-form blog post" },
  { value: "demo", label: "Demo", icon: Play, description: "Video demo or walkthrough" },
  { value: "video", label: "Video", icon: Video, description: "Video content" },
  { value: "infographic", label: "Infographic", icon: FileImage, description: "Visual infographic or image" },
  { value: "whitepaper", label: "Whitepaper/PDF", icon: FileText, description: "Downloadable PDF document" },
] as const;

type Category = (typeof CATEGORIES)[number]["value"];
type ContentType = (typeof CONTENT_TYPES)[number]["value"];

// Admin auth is handled server-side via token

/** Inline preview component based on content type */
function ResourcePreview({
  resource,
  onClose,
}: {
  resource: {
    id: number;
    title: string;
    contentType: string;
    content?: string | null;
    fileUrl?: string | null;
    fileName?: string | null;
    fileMimeType?: string | null;
    thumbnailUrl?: string | null;
  };
  onClose: () => void;
}) {
  const contentType = resource.contentType;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Preview Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div>
            <h3 className="text-lg font-bold text-gray-900">{resource.title}</h3>
            <span className="text-xs font-medium text-gray-500 uppercase">{contentType} Preview</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Preview Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Video / Demo Preview */}
          {(contentType === "video" || contentType === "demo") && resource.fileUrl && (
            <div className="mb-6">
              <video
                src={resource.fileUrl}
                controls
                className="w-full rounded-lg bg-black"
                style={{ maxHeight: "500px" }}
              >
                Your browser does not support the video tag.
              </video>
            </div>
          )}

          {/* Infographic Preview */}
          {contentType === "infographic" && (resource.fileUrl || resource.thumbnailUrl) && (
            <div className="mb-6 flex justify-center">
              <img
                src={resource.fileUrl || resource.thumbnailUrl || ""}
                alt={resource.title}
                className="max-w-full max-h-[600px] rounded-lg border border-gray-200"
              />
            </div>
          )}

          {/* Whitepaper/PDF Preview */}
          {contentType === "whitepaper" && resource.fileUrl && (
            <div className="mb-6">
              {resource.fileMimeType === "application/pdf" ? (
                <iframe
                  src={resource.fileUrl}
                  className="w-full rounded-lg border border-gray-200"
                  style={{ height: "600px" }}
                  title={resource.title}
                />
              ) : (
                <div className="bg-gray-50 rounded-lg p-8 text-center border border-gray-200">
                  <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-sm text-gray-600 mb-4">
                    {resource.fileName || "Document"} ({resource.fileMimeType})
                  </p>
                  <a
                    href={resource.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download File
                  </a>
                </div>
              )}
            </div>
          )}

          {/* WriteUp / Post - Markdown Preview */}
          {(contentType === "writeup" || contentType === "post") && resource.content && (
            <div className="prose prose-gray max-w-none">
              <Streamdown>{resource.content}</Streamdown>
            </div>
          )}

          {/* Fallback: show thumbnail if available */}
          {!resource.fileUrl && !resource.content && resource.thumbnailUrl && (
            <div className="flex justify-center">
              <img
                src={resource.thumbnailUrl}
                alt={resource.title}
                className="max-w-full max-h-[400px] rounded-lg"
              />
            </div>
          )}

          {/* No content available */}
          {!resource.fileUrl && !resource.content && !resource.thumbnailUrl && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-sm text-gray-500">No content or file uploaded yet.</p>
              <p className="text-xs text-gray-400 mt-2">Upload a file or add content to preview.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Get the icon component for a content type */
function getContentTypeIcon(contentType: string) {
  const ct = CONTENT_TYPES.find((t) => t.value === contentType);
  return ct ? ct.icon : FileText;
}

/** Get accepted file types based on content type */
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

export default function AdminResources() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!sessionStorage.getItem("kritrim_admin_token");
  });
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const loginMutation = trpc.resources.adminLogin.useMutation({
    onSuccess: (data) => {
      sessionStorage.setItem("kritrim_admin_token", data.token);
      setIsAuthenticated(true);
      setLoginError("");
      setLoginLoading(false);
    },
    onError: (err) => {
      setLoginError(err.message || "Invalid credentials. Please try again.");
      setLoginLoading(false);
    },
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError("");
    loginMutation.mutate({ username: loginUser, password: loginPass });
  };

  const handleLogout = () => {
    sessionStorage.removeItem("kritrim_admin_token");
    setIsAuthenticated(false);
  };

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [previewResource, setPreviewResource] = useState<null | NonNullable<typeof resources>[number]>(null);
  const [expandedCards, setExpandedCards] = useState<Set<number>>(new Set());
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    content: "",
    category: "whitepaper" as Category,
    contentType: "writeup" as ContentType,
    status: "draft" as "draft" | "published",
    author: "",
    tags: "",
  });
  const [uploadingFile, setUploadingFile] = useState<number | null>(null);
  const [uploadingThumb, setUploadingThumb] = useState<number | null>(null);
  const fileInputRefs = useRef<Record<number, HTMLInputElement | null>>({});
  const thumbInputRefs = useRef<Record<number, HTMLInputElement | null>>({});

  const utils = trpc.useUtils();
  const { data: resources, isLoading } = trpc.resources.listAll.useQuery();

  const createMutation = trpc.resources.create.useMutation({
    onSuccess: () => {
      toast.success("Resource created successfully!");
      utils.resources.listAll.invalidate();
      resetForm();
    },
    onError: (err) => toast.error(err.message),
  });

  const updateMutation = trpc.resources.update.useMutation({
    onSuccess: () => {
      toast.success("Resource updated successfully!");
      utils.resources.listAll.invalidate();
      resetForm();
    },
    onError: (err) => toast.error(err.message),
  });

  const deleteMutation = trpc.resources.delete.useMutation({
    onSuccess: () => {
      toast.success("Resource deleted!");
      utils.resources.listAll.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const uploadFileMutation = trpc.resources.uploadFile.useMutation({
    onSuccess: () => {
      toast.success("File uploaded successfully!");
      utils.resources.listAll.invalidate();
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
      status: "draft",
      author: "",
      tags: "",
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

    // 16MB limit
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

  const copyShareUrl = (slug: string) => {
    const url = `${window.location.origin}/resources/${slug}`;
    navigator.clipboard.writeText(url);
    toast.success("Share URL copied to clipboard!");
  };

  const toggleExpand = (id: number) => {
    setExpandedCards((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Simple admin login gate
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-lg border border-gray-200 p-8 w-full max-w-sm">
          <div className="text-center mb-8">
            <img src={LOGO_URL} alt="KriTrim-ai" className="h-16 w-16 object-contain mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-900">Admin Login</h2>
            <p className="text-sm text-gray-500 mt-2">Resource Management Dashboard</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold tracking-widest text-gray-600 mb-2">USER ID</label>
              <input
                type="text"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                placeholder="Enter user ID"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold tracking-widest text-gray-600 mb-2">PASSWORD</label>
              <input
                type="password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                placeholder="Enter password"
                required
              />
            </div>
            {loginError && <p className="text-sm text-red-600 font-medium">{loginError}</p>}
            <button
              type="submit"
              disabled={loginLoading}
              className="w-full px-4 py-3 bg-gray-900 text-white text-sm font-bold tracking-wide rounded-md hover:bg-gray-800 transition-colors disabled:opacity-50"
            >
              {loginLoading ? "AUTHENTICATING..." : "LOGIN"}
            </button>
          </form>
          <div className="mt-6 text-center">
            <Link href="/" className="text-xs text-gray-500 hover:text-gray-900">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-gray-500 hover:text-gray-900">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-lg sm:text-xl font-bold text-gray-900">Resource Management</h1>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => {
                resetForm();
                setShowForm(true);
              }}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">New Resource</span>
            </button>
            <button
              onClick={handleLogout}
              className="px-3 sm:px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-100 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Create/Edit Form */}
        {showForm && (
          <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-6">
              {editingId ? "Edit Resource" : "Create New Resource"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Title */}
                <div className="md:col-span-2">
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
                        {ct.label} — {ct.description}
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
                    {CATEGORIES.map((cat) => (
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
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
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

                {/* Tags */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold tracking-widest text-gray-600 mb-2">
                    TAGS (COMMA-SEPARATED)
                  </label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                    placeholder="ai, strategy, consulting, automation"
                  />
                </div>

                {/* Description */}
                <div className="md:col-span-2">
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

                {/* Content - Only show for writeup/post types */}
                {(formData.contentType === "writeup" || formData.contentType === "post") && (
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold tracking-widest text-gray-600 mb-2">
                      CONTENT (MARKDOWN SUPPORTED)
                    </label>
                    <textarea
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent font-mono"
                      rows={12}
                      placeholder="Full article content in Markdown format..."
                    />
                  </div>
                )}

                {/* Hint for file-based content types */}
                {(formData.contentType === "video" ||
                  formData.contentType === "demo" ||
                  formData.contentType === "infographic" ||
                  formData.contentType === "whitepaper") && (
                  <div className="md:col-span-2 bg-blue-50 border border-blue-200 rounded-md p-4">
                    <p className="text-sm text-blue-800">
                      <strong>Note:</strong> After creating this resource, use the upload buttons to attach the{" "}
                      {formData.contentType === "video" || formData.contentType === "demo"
                        ? "video file (.mp4, .webm)"
                        : formData.contentType === "infographic"
                          ? "infographic image"
                          : "PDF or document file"}
                      . You can also add a thumbnail image for the listing card.
                    </p>
                  </div>
                )}
              </div>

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
        )}

        {/* Resources List */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
          </div>
        ) : resources && resources.length > 0 ? (
          <div className="space-y-4">
            {resources.map((resource) => {
              const ContentIcon = getContentTypeIcon(resource.contentType || "writeup");
              const isExpanded = expandedCards.has(resource.id);

              return (
                <div
                  key={resource.id}
                  className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:border-gray-300 transition-colors"
                >
                  {/* Card Header */}
                  <div className="p-4 sm:p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <ContentIcon className="w-4 h-4 text-gray-500 shrink-0" />
                          <h3 className="text-base sm:text-lg font-bold text-gray-900">{resource.title}</h3>
                          <span
                            className={`px-2 py-0.5 text-xs font-bold rounded ${
                              resource.status === "published"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {resource.status.toUpperCase()}
                          </span>
                          <span className="px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-600 rounded">
                            {(resource.contentType || "writeup").toUpperCase()}
                          </span>
                          <span className="px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-600 rounded">
                            {resource.category.replace("_", " ").toUpperCase()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{resource.description}</p>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                          {resource.author && <span>By {resource.author}</span>}
                          <span>Views: {resource.viewCount}</span>
                          <span>Downloads: {resource.downloadCount}</span>
                          <span>Created: {new Date(resource.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>

                      {/* Thumbnail Preview */}
                      {resource.thumbnailUrl && (
                        <div className="hidden sm:block shrink-0">
                          <img
                            src={resource.thumbnailUrl}
                            alt={resource.title}
                            className="w-20 h-20 object-cover rounded-md border border-gray-200"
                          />
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-1 mt-4 pt-4 border-t border-gray-100">
                      {/* Preview */}
                      <button
                        onClick={() => setPreviewResource(resource)}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                        title="Preview content"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Preview
                      </button>

                      {/* Copy share URL */}
                      <button
                        onClick={() => copyShareUrl(resource.slug)}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                        title="Copy share URL"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        Share URL
                      </button>

                      {/* View public page */}
                      {resource.status === "published" && (
                        <Link
                          href={`/resources/${resource.slug}`}
                          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                          title="View public page"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          View Page
                        </Link>
                      )}

                      {/* Upload file */}
                      <button
                        onClick={() => fileInputRefs.current[resource.id]?.click()}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-50 rounded-md transition-colors"
                        title="Upload main file"
                        disabled={uploadingFile === resource.id}
                      >
                        {uploadingFile === resource.id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Upload className="w-3.5 h-3.5" />
                        )}
                        {resource.fileUrl ? "Replace File" : "Upload File"}
                      </button>
                      <input
                        ref={(el) => {
                          fileInputRefs.current[resource.id] = el;
                        }}
                        type="file"
                        className="hidden"
                        accept={getAcceptedFileTypes(resource.contentType || "writeup")}
                        onChange={(e) => {
                          handleFileUpload(e, resource.id, "file");
                          e.target.value = "";
                        }}
                      />

                      {/* Upload thumbnail */}
                      <button
                        onClick={() => thumbInputRefs.current[resource.id]?.click()}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-purple-700 hover:bg-purple-50 rounded-md transition-colors"
                        title="Upload thumbnail image"
                        disabled={uploadingThumb === resource.id}
                      >
                        {uploadingThumb === resource.id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Image className="w-3.5 h-3.5" />
                        )}
                        {resource.thumbnailUrl ? "Replace Thumb" : "Add Thumb"}
                      </button>
                      <input
                        ref={(el) => {
                          thumbInputRefs.current[resource.id] = el;
                        }}
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={(e) => {
                          handleFileUpload(e, resource.id, "thumbnail");
                          e.target.value = "";
                        }}
                      />

                      {/* Download file */}
                      {resource.fileUrl && (
                        <a
                          href={resource.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-green-700 hover:bg-green-50 rounded-md transition-colors"
                          title="Download file"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Download
                        </a>
                      )}

                      <div className="flex-1" />

                      {/* Toggle visibility */}
                      <button
                        onClick={() =>
                          updateMutation.mutate({
                            id: resource.id,
                            status: resource.status === "published" ? "draft" : "published",
                          })
                        }
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                          resource.status === "published"
                            ? "text-orange-700 hover:bg-orange-50"
                            : "text-green-700 hover:bg-green-50"
                        }`}
                        title={resource.status === "published" ? "Unpublish" : "Publish"}
                      >
                        {resource.status === "published" ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5" /> Unpublish
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" /> Publish
                          </>
                        )}
                      </button>

                      {/* Edit */}
                      <button
                        onClick={() => handleEdit(resource)}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-50 rounded-md transition-colors"
                        title="Edit"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => {
                          if (confirm("Are you sure you want to delete this resource?")) {
                            deleteMutation.mutate({ id: resource.id });
                          }
                        }}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 rounded-md transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>

                      {/* Expand/Collapse */}
                      <button
                        onClick={() => toggleExpand(resource.id)}
                        className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                        title={isExpanded ? "Collapse" : "Expand details"}
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <div className="border-t border-gray-200 bg-gray-50 p-4 sm:p-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-xs font-bold tracking-widest text-gray-500">SLUG</span>
                          <p className="text-gray-900 font-mono text-xs mt-1">/resources/{resource.slug}</p>
                        </div>
                        <div>
                          <span className="text-xs font-bold tracking-widest text-gray-500">CONTENT TYPE</span>
                          <p className="text-gray-900 mt-1">{(resource.contentType || "writeup").toUpperCase()}</p>
                        </div>
                        {resource.fileUrl && (
                          <div className="sm:col-span-2">
                            <span className="text-xs font-bold tracking-widest text-gray-500">FILE</span>
                            <p className="text-gray-900 mt-1 break-all text-xs">
                              {resource.fileName || "Attached"} ({resource.fileMimeType || "unknown"})
                            </p>
                          </div>
                        )}
                        {resource.tags && (
                          <div className="sm:col-span-2">
                            <span className="text-xs font-bold tracking-widest text-gray-500">TAGS</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {resource.tags.split(",").map((tag, i) => (
                                <span
                                  key={i}
                                  className="px-2 py-0.5 bg-gray-200 text-gray-700 text-xs rounded-full"
                                >
                                  {tag.trim()}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                        {resource.content && (
                          <div className="sm:col-span-2">
                            <span className="text-xs font-bold tracking-widest text-gray-500">CONTENT PREVIEW</span>
                            <p className="text-gray-700 mt-1 text-xs line-clamp-4">{resource.content}</p>
                          </div>
                        )}

                        {/* Inline mini-preview based on type */}
                        {(resource.contentType === "video" || resource.contentType === "demo") &&
                          resource.fileUrl && (
                            <div className="sm:col-span-2">
                              <span className="text-xs font-bold tracking-widest text-gray-500">VIDEO PREVIEW</span>
                              <video
                                src={resource.fileUrl}
                                controls
                                className="w-full max-w-lg rounded-md mt-2 border border-gray-200"
                                style={{ maxHeight: "250px" }}
                              />
                            </div>
                          )}

                        {resource.contentType === "infographic" &&
                          (resource.fileUrl || resource.thumbnailUrl) && (
                            <div className="sm:col-span-2">
                              <span className="text-xs font-bold tracking-widest text-gray-500">
                                IMAGE PREVIEW
                              </span>
                              <img
                                src={resource.fileUrl || resource.thumbnailUrl || ""}
                                alt={resource.title}
                                className="max-w-md max-h-64 rounded-md mt-2 border border-gray-200"
                              />
                            </div>
                          )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-2">No resources yet</h3>
            <p className="text-sm text-gray-600 mb-6">
              Create your first resource to start building your content library.
            </p>
            <button
              onClick={() => {
                resetForm();
                setShowForm(true);
              }}
              className="px-6 py-3 bg-gray-900 text-white text-sm font-bold tracking-wide rounded-md hover:bg-gray-800 transition-colors"
            >
              CREATE FIRST RESOURCE
            </button>
          </div>
        )}
      </div>

      {/* Preview Modal */}
      {previewResource && (
        <ResourcePreview resource={previewResource} onClose={() => setPreviewResource(null)} />
      )}
    </div>
  );
}
