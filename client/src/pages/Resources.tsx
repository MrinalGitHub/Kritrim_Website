import { useState, useMemo } from "react";
import { trpc } from "@/lib/trpc";
import { Link, useLocation } from "wouter";
import { LOGO_URL } from "@/lib/logo";
import { useAuth } from "@/_core/hooks/useAuth";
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
} from "lucide-react";

const CATEGORIES = [
  { value: "all", label: "All Resources", icon: BookOpen },
  { value: "whitepaper", label: "Whitepapers", icon: FileText },
  { value: "case_study", label: "Case Studies", icon: Lightbulb },
  { value: "guide", label: "Guides", icon: BookOpen },
  { value: "blog_post", label: "Blog Posts", icon: PenTool },
] as const;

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

export default function Resources() {
  const { isAuthenticated: oauthAuth, logout: oauthLogout } = useAuth();
  const [, setLocation] = useLocation();

  // Simple login state from sessionStorage (non-OAuth)
  const [simpleAuth, setSimpleAuth] = useState(() => {
    return !!sessionStorage.getItem("kritrim_admin_token");
  });

  const isAuthenticated = oauthAuth || simpleAuth;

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

  const { data: resources, isLoading } = trpc.resources.listPublished.useQuery({
    category: activeCategory === "all" ? undefined : activeCategory,
  });

  const filteredResources = useMemo(() => {
    if (!resources) return [];
    if (!searchQuery.trim()) return resources;
    const query = searchQuery.toLowerCase();
    return resources.filter(
      (r) =>
        r.title.toLowerCase().includes(query) ||
        r.description.toLowerCase().includes(query) ||
        (r.tags && r.tags.toLowerCase().includes(query)) ||
        (r.author && r.author.toLowerCase().includes(query))
    );
  }, [resources, searchQuery]);

  /** Get CTA text based on content type */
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
            <nav className="flex gap-6 sm:gap-12 items-center">
              <Link href="/about" className="text-xs font-bold tracking-widest text-gray-900 hover:text-gray-600">
                ABOUT US
              </Link>
              <Link href="/resources" className="text-xs font-bold tracking-widest text-gray-900 hover:text-gray-600 border-b-2 border-gray-900 pb-1">
                RESOURCES
              </Link>
              {isAuthenticated ? (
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
      </section>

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

                return (
                  <Link
                    key={resource.id}
                    href={`/resources/${resource.slug}`}
                    className="group block"
                  >
                    <article className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:border-gray-400 hover:shadow-lg transition-all h-full flex flex-col">
                      {/* Thumbnail */}
                      {resource.thumbnailUrl ? (
                        <div className="aspect-video bg-gray-100 overflow-hidden relative">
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
                        <div className="aspect-video bg-gray-100 flex items-center justify-center relative">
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
                          <div className="text-xs text-gray-500">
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
                          </div>
                          <span className="text-xs font-bold text-gray-900 flex items-center gap-1 group-hover:gap-2 transition-all">
                            {ctaText} <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </article>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {searchQuery ? "No matching resources" : "No resources available yet"}
              </h3>
              <p className="text-sm text-gray-600">
                {searchQuery
                  ? "Try adjusting your search query or category filter."
                  : "Check back soon for new content."}
              </p>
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
              <p className="text-xs text-gray-500">Your AI Partner for Pilots & PoCs</p>
            </div>
            <p className="text-xs text-gray-500">© Copyrights 2026 Kritrim-ai. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
