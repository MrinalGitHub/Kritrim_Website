import { useEffect, useMemo } from "react";
import { trpc } from "@/lib/trpc";
import { Link, useParams } from "wouter";
import { LOGO_URL } from "@/lib/logo";
import { Streamdown } from "streamdown";
import {
  ArrowLeft,
  Download,
  FileText,
  Calendar,
  User,
  Eye,
  Copy,
  Loader2,
  Video,
  FileImage,
  BookOpen,
  Play,
  PenTool,
  ArrowRight,
  Clock,
} from "lucide-react";
import { toast } from "sonner";

const categoryLabels: Record<string, string> = {
  whitepaper: "Whitepaper",
  case_study: "Case Study",
  guide: "Guide",
  blog_post: "Blog Post",
};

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
  whitepaper: "PDF Document",
};

export default function ResourceDetail() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug || "";

  const { data: resource, isLoading } = trpc.resources.getBySlug.useQuery(
    { slug },
    { enabled: !!slug }
  );

  const trackDownload = trpc.resources.trackDownload.useMutation();

  // Update document title and OG meta tags dynamically
  useEffect(() => {
    if (!resource) return;

    document.title = `${resource.title} | Kritrim-ai Resources`;

    const setMeta = (property: string, content: string) => {
      let el = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("property", property);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const setNameMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const pageUrl = window.location.href;
    const contentType = resource.contentType || "writeup";

    setMeta("og:title", resource.title);
    setMeta("og:description", resource.description);
    setMeta("og:url", pageUrl);
    setMeta("og:type", contentType === "video" || contentType === "demo" ? "video.other" : "article");
    setMeta("og:site_name", "Kritrim-ai");
    if (resource.thumbnailUrl) {
      setMeta("og:image", resource.thumbnailUrl);
      setMeta("og:image:width", "1200");
      setMeta("og:image:height", "630");
    }

    setNameMeta("twitter:card", "summary_large_image");
    setNameMeta("twitter:title", resource.title);
    setNameMeta("twitter:description", resource.description);
    if (resource.thumbnailUrl) {
      setNameMeta("twitter:image", resource.thumbnailUrl);
    }

    return () => {
      document.title = "Kritrim-ai";
    };
  }, [resource]);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: resource?.title,
          text: resource?.description,
          url,
        });
      } catch {
        await navigator.clipboard.writeText(url);
        toast.success("Link copied to clipboard!");
      }
    } else {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard!");
    }
  };

  const handleCopyUrl = async () => {
    await navigator.clipboard.writeText(window.location.href);
    toast.success("Share URL copied! Paste it in your LinkedIn post.");
  };

  const handleDownload = () => {
    if (resource?.fileUrl) {
      trackDownload.mutate({ slug });
      window.open(resource.fileUrl, "_blank");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    );
  }

  if (!resource) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Resource Not Found</h1>
          <p className="text-gray-600 mb-6">
            This resource may have been removed or is not yet published.
          </p>
          <Link
            href="/resources"
            className="text-sm font-bold tracking-widest text-gray-900 hover:text-gray-600"
          >
            BROWSE ALL RESOURCES
          </Link>
        </div>
      </div>
    );
  }

  const tags = resource.tags ? resource.tags.split(",").map((t) => t.trim()) : [];
  const contentType = resource.contentType || "writeup";
  const ContentIcon = contentTypeIcons[contentType] || FileText;
  const contentLabel = contentTypeLabels[contentType] || "Article";
  const isVideoType = contentType === "video" || contentType === "demo";
  const isImageType = contentType === "infographic";
  const isPdfType = contentType === "whitepaper" || resource.fileMimeType?.includes("pdf");

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-gray-50 border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 py-6 sm:py-8">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-3">
              <img src={LOGO_URL} alt="Kritrim-ai" className="h-12 w-12 sm:h-14 sm:w-14 object-contain" />
              <span className="text-base sm:text-lg font-bold tracking-wide text-gray-900">Kritrim-ai</span>
            </Link>
            <nav className="flex gap-6 sm:gap-12">
              <Link
                href="/about"
                className="text-xs font-bold tracking-widest text-gray-900 hover:text-gray-600"
              >
                ABOUT US
              </Link>
              <Link
                href="/resources"
                className="text-xs font-bold tracking-widest text-gray-900 hover:text-gray-600"
              >
                RESOURCES
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Back Navigation */}
      <div className="max-w-4xl mx-auto px-6 sm:px-12 pt-8">
        <Link
          href="/resources"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Resources
        </Link>
      </div>

      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-6 sm:px-12 py-8">
        {/* Category & Meta */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span
            className={`px-3 py-1 text-xs font-bold rounded ${
              categoryColors[resource.category] || "bg-gray-100 text-gray-600"
            }`}
          >
            {(categoryLabels[resource.category] || resource.category).toUpperCase()}
          </span>
          <span className="flex items-center gap-1 px-3 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded">
            <ContentIcon className="w-3 h-3" />
            {contentLabel}
          </span>
          {resource.publishedAt && (
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <Calendar className="w-3 h-3" />
              {new Date(resource.publishedAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          )}
          {resource.author && (
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <User className="w-3 h-3" />
              {resource.author}
            </span>
          )}
          <span className="flex items-center gap-1 text-xs text-gray-500">
            <Eye className="w-3 h-3" />
            {resource.viewCount} views
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-6 text-gray-900">
          {resource.title}
        </h1>

        {/* Description */}
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">{resource.description}</p>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 mb-10 pb-8 border-b border-gray-200">
          {resource.fileUrl && (
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-5 py-3 bg-gray-900 text-white text-sm font-bold tracking-wide rounded-md hover:bg-gray-800 transition-colors"
            >
              <Download className="w-4 h-4" />
              {isVideoType ? "DOWNLOAD VIDEO" : isPdfType ? "DOWNLOAD PDF" : isImageType ? "DOWNLOAD IMAGE" : "DOWNLOAD FILE"}
            </button>
          )}
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 bg-[#0A66C2] text-white text-sm font-bold tracking-wide rounded-md hover:bg-[#004182] transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            LINKEDIN
          </a>
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(resource.title)}&url=${encodeURIComponent(window.location.href)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 bg-black text-white text-sm font-bold tracking-wide rounded-md hover:bg-gray-800 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            X / TWITTER
          </a>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${resource.title} - ${window.location.href}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 bg-green-600 text-white text-sm font-bold tracking-wide rounded-md hover:bg-green-700 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            WHATSAPP
          </a>
          <button
            onClick={handleCopyUrl}
            className="flex items-center gap-2 px-5 py-3 border border-gray-300 text-gray-700 text-sm font-bold tracking-wide rounded-md hover:bg-gray-50 transition-colors"
            title="Copy URL"
          >
            <Copy className="w-4 h-4" />
            COPY LINK
          </button>
        </div>

        {/* === CONTENT TYPE SPECIFIC RENDERING === */}

        {/* Video / Demo Player */}
        {isVideoType && resource.fileUrl && (
          <div className="mb-10">
            <video
              src={resource.fileUrl}
              controls
              poster={resource.thumbnailUrl || undefined}
              className="w-full rounded-lg bg-black shadow-lg"
              style={{ maxHeight: "560px" }}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        )}

        {/* Infographic - Full Width Image */}
        {isImageType && (resource.fileUrl || resource.thumbnailUrl) && (
          <div className="mb-10">
            <img
              src={resource.fileUrl || resource.thumbnailUrl || ""}
              alt={resource.title}
              className="w-full h-auto rounded-lg border border-gray-200 shadow-sm"
            />
          </div>
        )}

        {/* Thumbnail / Hero Image (for non-video, non-infographic types) */}
        {!isVideoType && !isImageType && resource.thumbnailUrl && (
          <div className="mb-10 rounded-lg overflow-hidden border border-gray-200">
            <img
              src={resource.thumbnailUrl}
              alt={resource.title}
              className="w-full h-auto"
            />
          </div>
        )}

        {/* Content Body (Markdown) */}
        {resource.content && (
          <div className="prose prose-gray prose-lg max-w-none mb-10">
            <Streamdown>{resource.content}</Streamdown>
          </div>
        )}

        {/* Embedded PDF Viewer */}
        {isPdfType && resource.fileUrl && resource.fileMimeType?.includes("pdf") && (
          <div className="mb-10">
            <h3 className="text-xs font-bold tracking-widest text-gray-600 mb-4">
              DOCUMENT PREVIEW
            </h3>
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <iframe
                src={resource.fileUrl}
                className="w-full h-[600px] sm:h-[800px]"
                title="Document preview"
              />
            </div>
          </div>
        )}

        {/* Tags */}
        {tags.length > 0 && (
          <div className="mb-10 pt-8 border-t border-gray-200">
            <h3 className="text-xs font-bold tracking-widest text-gray-600 mb-3">TAGS</h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Share CTA */}
        <div className="bg-gray-50 rounded-lg p-8 text-center mb-10">
          <h3 className="text-xl font-bold text-gray-900 mb-3">
            Found this resource valuable?
          </h3>
          <p className="text-sm text-gray-600 mb-6">
            Share it with your network to help others discover it.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-[#0A66C2] text-white text-sm font-bold tracking-wide rounded-md hover:bg-[#004182] transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              SHARE ON LINKEDIN
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(resource.title)}&url=${encodeURIComponent(window.location.href)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-black text-white text-sm font-bold tracking-wide rounded-md hover:bg-gray-800 transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              SHARE ON X
            </a>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${resource.title} - ${window.location.href}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white text-sm font-bold tracking-wide rounded-md hover:bg-green-700 transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              SHARE ON WHATSAPP
            </a>
            <button
              onClick={handleCopyUrl}
              className="flex items-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 text-sm font-bold tracking-wide rounded-md hover:bg-gray-50 transition-colors"
            >
              <Copy className="w-4 h-4" />
              COPY LINK
            </button>
          </div>
        </div>

        {/* Related Resources */}
        {resource && (
          <RelatedResources
            resourceId={resource.id}
            category={resource.category}
          />
        )}

        {/* WhatsApp CTA */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center mb-10">
          <h3 className="text-xl font-bold text-gray-900 mb-3">
            Want to discuss this further?
          </h3>
          <p className="text-sm text-gray-600 mb-6">
            Connect with our team directly on WhatsApp for a personalized conversation.
          </p>
          <a
            href={`https://wa.me/916281145889?text=${encodeURIComponent(`Hello Kritrim-ai, I just read "${resource.title}" on your Resources page and would like to discuss it further.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white text-sm font-bold tracking-wide rounded-md hover:bg-green-700 transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            CONNECT ON WHATSAPP
          </a>
        </div>
      </article>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <img src={LOGO_URL} alt="Kritrim-ai" className="h-8 w-8 object-contain" />
                <h3 className="text-sm font-bold tracking-wide">Kritrim-ai</h3>
              </div>
              <p className="text-xs text-gray-500">Your AI Partner for Pilots & PoCs</p>
            </div>
            <p className="text-xs text-gray-500">© Copyrights 2026 Kritrim-ai. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

/**
 * Estimate reading time based on content length.
 */
function estimateReadingTime(
  content: string | null | undefined,
  description: string | null | undefined,
  contentType: string
): string {
  if (contentType === "video" || contentType === "demo") return "Watch";
  const text = content || description || "";
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(2, Math.ceil(wordCount / 200));
  if (contentType === "whitepaper") return `${Math.max(5, minutes)} min read`;
  if (contentType === "infographic") return "2 min view";
  return `${minutes} min read`;
}

/**
 * Related Resources section component.
 * Fetches up to 3 resources in the same category, excluding the current one.
 */
function RelatedResources({
  resourceId,
  category,
}: {
  resourceId: number;
  category: string;
}) {
  const queryInput = useMemo(
    () => ({ id: resourceId, category }),
    [resourceId, category]
  );
  const { data: related, isLoading } = trpc.resources.related.useQuery(queryInput);

  if (isLoading) {
    return (
      <div className="mb-10 pt-8 border-t border-gray-200">
        <h3 className="text-xs font-bold tracking-widest text-gray-600 mb-6">
          RELATED RESOURCES
        </h3>
        <div className="flex justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin text-gray-300" />
        </div>
      </div>
    );
  }

  if (!related || related.length === 0) return null;

  return (
    <div className="mb-10 pt-8 border-t border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xs font-bold tracking-widest text-gray-600">
          RELATED RESOURCES
        </h3>
        <Link
          href="/resources"
          className="text-xs font-bold tracking-widest text-gray-500 hover:text-gray-900 flex items-center gap-1 transition-colors"
        >
          VIEW ALL <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {related.map((item) => {
          const ContentIcon =
            contentTypeIcons[item.contentType || "writeup"] || FileText;
          const contentLabel =
            contentTypeLabels[item.contentType || "writeup"] || "Article";
          return (
            <Link
              key={item.id}
              href={`/resources/${item.slug}`}
              className="group block"
            >
              <article className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-all h-full flex flex-col">
                {/* Thumbnail */}
                <div className="aspect-[16/9] bg-gray-100 overflow-hidden">
                  {item.thumbnailUrl ? (
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <FileText className="w-10 h-10 text-gray-300" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                        categoryColors[item.category] ||
                        "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {item.category.replace("_", " ").toUpperCase()}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] font-medium text-gray-500">
                      <ContentIcon className="w-2.5 h-2.5" />
                      {contentLabel}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-gray-600 transition-colors">
                    {item.title}
                  </h4>

                  <p className="text-xs text-gray-500 line-clamp-2 flex-1 mb-3">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between text-[10px] text-gray-400 pt-2 border-t border-gray-100">
                    <div className="flex items-center gap-1">
                      {item.publishedAt && (
                        <span>
                          {new Date(item.publishedAt).toLocaleDateString(
                            "en-US",
                            { month: "short", day: "numeric", year: "numeric" }
                          )}
                        </span>
                      )}
                      <span className="flex items-center gap-0.5">
                        <span>·</span>
                        <Clock className="w-2.5 h-2.5" />
                        <span>
                          {estimateReadingTime(
                            item.content,
                            item.description,
                            item.contentType || "writeup"
                          )}
                        </span>
                      </span>
                    </div>
                    <span className="font-bold text-gray-900 flex items-center gap-0.5 group-hover:gap-1 transition-all">
                      READ <ArrowRight className="w-2.5 h-2.5" />
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
