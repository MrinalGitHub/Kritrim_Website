import { useState, useRef, useCallback, useEffect } from "react";
import { X, Maximize, Minimize, Download, Phone, Share2, Link2, Check } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Link, useLocation } from "wouter";
import { LOGO_URL, LOGO_URL_TRANSPARENT } from "@/lib/logo";
import MobileHeader from "@/components/MobileHeader";
import FloatingActions from "@/components/FloatingActions";
import ClientLogoRibbon from "@/components/ClientLogoRibbon";

/**
 * DESIGN PHILOSOPHY: Minimalist, Clean, Professional
 * - Bold, large typography for hierarchy
 * - Minimal color accents (only when necessary)
 * - Fully responsive across mobile, tablet, desktop
 * - Empathetic, suggestive tone throughout — no accusatory language
 */

interface Card {
  id: number;
  label: string;
  title: string;
  description: string;
  backgroundColor: string;
  textColor: string;
}

const cards: Card[] = [
  {
    id: 1,
    label: "CONSULT",
    title: "AI Strategy & Consulting",
    description: "A thoughtful companion on your journey from exploring AI possibilities to a clear, confident action plan.",
    backgroundColor: "bg-yellow-100",
    textColor: "text-gray-900",
  },
  {
    id: 2,
    label: "ACCELERATE",
    title: "Sovereign AI & LCNC Accelerators",
    description: "Build AI capabilities that remain firmly within your control — with data sovereignty, compliance, and team independence.",
    backgroundColor: "bg-blue-200",
    textColor: "text-gray-900",
  },
  {
    id: 3,
    label: "VISION",
    title: "AI-Powered Visual Inspection",
    description: "Give your quality team a tireless assistant that catches the subtle defects even experienced eyes might miss.",
    backgroundColor: "bg-red-200",
    textColor: "text-gray-900",
  },
  {
    id: 4,
    label: "AUTOMATE",
    title: "Agentic Process Automation",
    description: "Digital colleagues that handle the repetitive work reliably, so your talented team can focus on what truly matters.",
    backgroundColor: "bg-emerald-100",
    textColor: "text-gray-900",
  },
  {
    id: 5,
    label: "AI-CLAWBOT",
    title: "ClawBot Strategy & Development",
    description: "Your first autonomous AI team member — a digital employee that works alongside your people, 24/7.",
    backgroundColor: "bg-purple-100",
    textColor: "text-gray-900",
  },
];

const cardVideos: Record<number, string> = {
  1: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/pro-consult-v13_cfeccc4a.mp4",
  2: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/pro-accelerate-v13_d15609c5.mp4",
  3: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/pro-vision-v13_9b21798b.mp4",
  4: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/pro-automate-v13_8924babb.mp4",
  5: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/pro-clawbot-v13_db9e8b8e.mp4"
};

const cardFactsheets: Record<number, string> = {
  1: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/kritrim-factsheet-consult_ceba64b3.pdf",
  2: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/kritrim-factsheet-accelerate_a1e59187.pdf",
  3: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/kritrim-factsheet-vision_f3c32896.pdf",
  4: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/kritrim-factsheet-automate_14cf78fa.pdf",
  5: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/kritrim-factsheet-clawbot_ce13f0c6.pdf",
};

const cardFactsheetNames: Record<number, string> = {
  1: "Kritrim-ai-Consult-Factsheet.pdf",
  2: "Kritrim-ai-Accelerate-Factsheet.pdf",
  3: "Kritrim-ai-Vision-Factsheet.pdf",
  4: "Kritrim-ai-Automate-Factsheet.pdf",
  5: "Kritrim-ai-ClawBot-Factsheet.pdf",
};

const whatsappSvg = (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const whatsappSmallSvg = (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

export default function Home() {
  let { user, loading, error, isAuthenticated: oauthAuth, logout: oauthLogout } = useAuth();
  const [, setLocation] = useLocation();

  // Simple login state from sessionStorage (non-OAuth)
  const [simpleAuth, setSimpleAuth] = useState(() => {
    return !!sessionStorage.getItem("kritrim_admin_token");
  });
  const simpleUser = sessionStorage.getItem("kritrim_user");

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

  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [isVideoFullscreen, setIsVideoFullscreen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // CSS-based fullscreen toggle (works in iframes where Fullscreen API is blocked)
  const handleFullscreen = useCallback(() => {
    setIsVideoFullscreen(prev => !prev);
  }, []);

  // Set OG meta tags for social sharing
  useEffect(() => {
    document.title = "Kritrim-ai | Affordable AI Pilots & PoCs for MSMEs";

    const metaTags: Record<string, string> = {
      "og:title": "Kritrim-ai | Affordable AI Pilots & PoCs for MSMEs",
      "og:description": "Your AI Partner for Pilots & PoCs. Affordable, low-risk AI solutions starting at $9,402 for MSMEs, Research Labs & Startups.",
      "og:image": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/og-home_5171076b.png",
      "og:image:width": "1200",
      "og:image:height": "630",
      "og:type": "website",
      "og:site_name": "Kritrim-ai",
      "twitter:card": "summary_large_image",
      "twitter:title": "Kritrim-ai | Affordable AI Pilots & PoCs for MSMEs",
      "twitter:description": "Your AI Partner for Pilots & PoCs. Affordable, low-risk AI solutions starting at $9,402.",
      "twitter:image": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/og-home_5171076b.png",
    };

    Object.entries(metaTags).forEach(([property, content]) => {
      const attr = property.startsWith("twitter:") ? "name" : "property";
      let el = document.querySelector(`meta[${attr}="${property}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, property);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    });

    // Inject page-specific JSON-LD (ProfessionalService for Home)
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": "Kritrim-ai",
      "image": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/og-home_5171076b.png",
      "description": "Affordable, low-risk AI Pilots & PoCs for MSMEs. Your AI Partner for Pilots & PoCs starting at $9,402.",
      "url": "https://kritrim-ai.com",
      "telephone": "+91-628-114-5889",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Kalinga Block, RV Avaneendra",
        "addressLocality": "Hyderabad",
        "addressRegion": "Telangana",
        "postalCode": "500049",
        "addressCountry": "IN"
      },
      "priceRange": "From $9,402",
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "18:00"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "AI Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": "AI Strategy & Consulting", "description": "Free consultation over your current AS-IS process with a clear AI action plan." }
          },
          {
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": "Sovereign AI & LCNC Accelerators", "description": "Build AI capabilities with data sovereignty, compliance, and team independence." }
          },
          {
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": "AI-Powered Visual Inspection", "description": "Vision AI solutions for inspection and fault detection." }
          },
          {
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": "Agentic Process Automation", "description": "Digital colleagues that handle repetitive work reliably." }
          },
          {
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": "ClawBot Strategy & Development", "description": "Your first autonomous AI team member working alongside your people 24/7." }
          }
        ]
      }
    };

    let scriptEl = document.querySelector('script[data-jsonld="home"]') as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.type = "application/ld+json";
      scriptEl.setAttribute("data-jsonld", "home");
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(jsonLd);

    return () => {
      scriptEl?.remove();
    };
  }, []);

  // Close video fullscreen on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isVideoFullscreen) {
        setIsVideoFullscreen(false);
      }
    };
    if (isVideoFullscreen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isVideoFullscreen]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    requirementBrief: "",
  });

  const submitMutation = trpc.contact.submit.useMutation({
    onSuccess: (data) => {
      toast.success(data.message);
      setFormData({ name: "", email: "", phone: "", requirementBrief: "" });
    },
    onError: (error) => {
      toast.error(error.message || "Failed to submit form. Please try again.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitMutation.mutate(formData);
  };

  const handleCardClick = (cardId: number) => {
    setExpandedCard(cardId);
  };

  const handleCloseExpanded = () => {
    setExpandedCard(null);
  };

  const [linkCopied, setLinkCopied] = useState(false);

  const getShareUrl = (cardId: number) => {
    return `${window.location.origin}/?service=${cards[cardId - 1].label.toLowerCase()}`;
  };

  const getShareText = (cardId: number) => {
    const card = cards[cardId - 1];
    return `${card.title} — ${card.description} Learn more at Kritrim-ai`;
  };

  const handleCopyLink = (cardId: number) => {
    navigator.clipboard.writeText(getShareUrl(cardId)).then(() => {
      setLinkCopied(true);
      toast.success("Link copied to clipboard!");
      setTimeout(() => setLinkCopied(false), 2000);
    });
  };

  const handleShareLinkedIn = (cardId: number) => {
    const url = encodeURIComponent(getShareUrl(cardId));
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank', 'width=600,height=500');
  };

  const handleShareTwitter = (cardId: number) => {
    const text = encodeURIComponent(getShareText(cardId));
    const url = encodeURIComponent(getShareUrl(cardId));
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank', 'width=600,height=500');
  };

  const handleShareWhatsApp = (cardId: number) => {
    const text = encodeURIComponent(`${getShareText(cardId)}\n${getShareUrl(cardId)}`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* HEADER */}
      <MobileHeader
        navItems={[
          { label: "ABOUT US", href: "/about" },
          { label: "RESOURCES", href: "/resources" },
        ]}
      />

      {/* HERO SECTION */}
      <section className="bg-gray-50 border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-12">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 flex flex-col gap-6 sm:gap-8 lg:gap-10">
              {/* Main Headline */}
              <h1 className="font-black leading-[1.05] text-gray-900 tracking-tight" style={{fontSize: 'clamp(2.5rem, 7vw, 90px)'}}>
                Affordable, low-risk AI Pilots & PoCs for MSMEs
              </h1>

              {/* Large Number */}
              <div className="flex items-baseline gap-1 sm:gap-2 overflow-hidden">
                <span className="font-light text-gray-300 tracking-tighter" style={{
                  WebkitTextStroke: "1.5px #999",
                  paintOrder: "stroke fill",
                  fontSize: 'clamp(48px, 11vw, 170px)',
                  lineHeight: 1
                }}>
                  $9,402
                </span>
                <span className="text-3xl sm:text-4xl lg:text-6xl font-black text-gray-900">
                  .52*
                </span>
              </div>

              {/* Footnote */}
              <span className="text-xs font-bold tracking-widest text-gray-500">
                *Average price of PoC/MVP for MSMEs
              </span>

              {/* Description */}
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                With 50+ AI PoCs and MVPs delivered, Kritrim-ai helps your teams experiment faster, surface value earlier, and spend their experimentation currency wisely.
              </p>
            </div>

            {/* Right Column - Logo Display (top-right aligned) */}
            <div className="hidden lg:flex col-span-1 justify-end items-start pt-4">
              <img src={LOGO_URL_TRANSPARENT} alt="Kritrim-ai" className="w-48 h-48 xl:w-56 xl:h-56 object-contain opacity-90 drop-shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* FIVE CARDS SECTION */}
      <section className="bg-white border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-0">
            {cards.map((card, index) => (
              <div
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                className={`${card.backgroundColor} ${card.textColor} p-6 sm:p-8 cursor-pointer transition-all hover:opacity-80 border-b sm:border-b-0 ${
                  index !== cards.length - 1 ? "sm:border-r border-gray-400" : ""
                } flex flex-col justify-between min-h-[240px] sm:min-h-[280px] lg:min-h-[320px]`}
              >
                <div>
                  <span className="text-xs font-bold tracking-widest text-gray-700 block mb-3 sm:mb-4">
                    {card.label}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-sm text-gray-800 mb-4">
                    {card.description}
                  </p>
                </div>
                <div className="text-4xl sm:text-5xl font-light text-gray-400">
                  0{card.id}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT LOGO RIBBON */}
      <ClientLogoRibbon />

      {/* BOTTOM SECTION - Split Layout */}
      <section className="bg-white border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 min-h-96">
            {/* Left Column - Contact Form */}
            <div className="bg-white p-6 sm:p-8 lg:p-12 md:border-r border-gray-300 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold tracking-widest text-gray-600 block mb-4 sm:mb-6">
                  LET'S EXPLORE TOGETHER
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-8 sm:mb-12 text-gray-900 leading-tight">
                  Share your goals — we'd love to listen.
                </h2>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b-2 border-gray-300 pb-2">
                  <input
                    type="text"
                    placeholder="Name *"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full bg-transparent text-sm font-medium text-gray-900 placeholder-gray-500 focus:outline-none"
                  />
                </div>
                <div className="border-b-2 border-gray-300 pb-2">
                  <input
                    type="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full bg-transparent text-sm font-medium text-gray-900 placeholder-gray-500 focus:outline-none"
                  />
                </div>
                <div className="border-b-2 border-gray-300 pb-2">
                  <input
                    type="tel"
                    placeholder="Phone Number (Optional)"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-transparent text-sm font-medium text-gray-900 placeholder-gray-500 focus:outline-none"
                  />
                </div>
                <div className="border-b-2 border-gray-300 pb-2">
                  <textarea
                    placeholder="Tell us about your goals *"
                    value={formData.requirementBrief}
                    onChange={(e) => setFormData({ ...formData, requirementBrief: e.target.value })}
                    required
                    rows={4}
                    className="w-full bg-transparent text-sm font-medium text-gray-900 placeholder-gray-500 focus:outline-none resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitMutation.isPending}
                  className="w-full py-4 bg-gray-900 text-white font-bold tracking-wide hover:bg-gray-800 transition-colors"
                >
                  {submitMutation.isPending ? "SUBMITTING..." : "SUBMIT"}
                </button>
                <div className="pt-4 border-t border-gray-300">
                  <p className="text-xs text-gray-600 mb-3 text-center">OR CONNECT DIRECTLY</p>
                  <a
                    href="https://wa.me/916281145889?text=Hello%20Kritrim-ai%2C%20I%20would%20like%20to%20discuss%20AI%20solutions%20for%20my%20business."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 text-gray-900 hover:text-green-600 transition-colors"
                  >
                    {whatsappSvg}
                    <span className="text-sm font-bold">+91 628 114 5889</span>
                  </a>
                </div>
              </form>
            </div>

            {/* Right Column - Company Info */}
            <div className="bg-gray-900 text-white p-6 sm:p-8 lg:p-12 flex flex-col justify-between min-h-[300px]">
              <div>
                {/* Prominent Logo */}
                <div className="flex flex-col items-center mb-8">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 mb-3">
                    <img src={LOGO_URL} alt="Kritrim-ai" className="h-24 w-24 sm:h-28 sm:w-28 lg:h-32 lg:w-32 object-contain" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold tracking-wide text-white">Kritrim-ai</h3>
                  <p className="text-xs text-gray-400 mt-1">Affordable, low-risk AI Pilots & PoCs for MSMEs</p>
                </div>

                <div className="border-t border-gray-700 pt-6">
                  <div className="text-sm space-y-2 leading-relaxed">
                    <p>Kalinga Block, RV Avaneendra</p>
                    <p>Manikonda, Hyderabad</p>
                    <p>Telangana 500089, India</p>
                  </div>

                  {/* Phone */}
                  <div className="mt-6 space-y-3">
                    <a href="tel:+916281145889" className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                      <span>+91 628 114 5889</span>
                    </a>
                    <a href="mailto:hello@kritrim-ai.com" className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                      <span>hello@kritrim-ai.com</span>
                    </a>
                  </div>

                  {/* WhatsApp CTA */}
                  <a
                    href="https://wa.me/916281145889?text=Hello%20Kritrim-ai%2C%20I%27d%20like%20to%20discuss%20AI%20solutions%20for%20my%20MSME."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white text-sm font-bold rounded-lg hover:bg-green-700 transition-colors"
                  >
                    {whatsappSvg}
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-gray-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <p className="text-xs text-gray-500">© Copyrights 2026 Kritrim-ai. All rights reserved.</p>
                <div className="flex gap-4">
                  <Link href="/about" className="text-xs text-gray-500 hover:text-gray-300">About</Link>
                  <Link href="/resources" className="text-xs text-gray-500 hover:text-gray-300">Resources</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPANDED CARD - TRUE FULLSCREEN */}
      {expandedCard !== null && (
        <div className="fixed inset-0 z-50 bg-white overflow-y-auto">
          <div className="w-full min-h-screen relative">
            {/* Top Bar with Back / Share / Close */}
            <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-gray-200 px-4 sm:px-8 lg:px-16 py-3 sm:py-4 flex items-center justify-between">
              <button
                onClick={handleCloseExpanded}
                className="inline-flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-gray-900 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                BACK
              </button>

              {/* Share Buttons */}
              <div className="flex items-center gap-1 sm:gap-2">
                {/* LinkedIn */}
                <button
                  onClick={() => handleShareLinkedIn(expandedCard!)}
                  className="p-2 rounded-full hover:bg-blue-50 transition-colors group"
                  title="Share on LinkedIn"
                >
                  <svg className="w-5 h-5 text-gray-500 group-hover:text-[#0A66C2] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </button>

                {/* Twitter/X */}
                <button
                  onClick={() => handleShareTwitter(expandedCard!)}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors group hidden sm:block"
                  title="Share on X (Twitter)"
                >
                  <svg className="w-5 h-5 text-gray-500 group-hover:text-black transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </button>

                {/* WhatsApp */}
                <button
                  onClick={() => handleShareWhatsApp(expandedCard!)}
                  className="p-2 rounded-full hover:bg-green-50 transition-colors group"
                  title="Share on WhatsApp"
                >
                  <svg className="w-5 h-5 text-gray-500 group-hover:text-green-600 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </button>

                {/* Copy Link */}
                <button
                  onClick={() => handleCopyLink(expandedCard!)}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors group"
                  title="Copy link"
                >
                  {linkCopied ? (
                    <Check className="w-5 h-5 text-green-600" />
                  ) : (
                    <Link2 className="w-5 h-5 text-gray-500 group-hover:text-gray-900 transition-colors" />
                  )}
                </button>

                {/* Divider */}
                <div className="w-px h-6 bg-gray-300 mx-1 hidden sm:block" />

                {/* Close */}
                <button
                  onClick={handleCloseExpanded}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-900" />
                </button>
              </div>
            </div>

            {/* Fullscreen Content */}
            <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-16 py-8 sm:py-12 lg:py-16">
              {expandedCard && (
                <>
                  <span className="text-xs font-bold tracking-widest text-gray-600 block mb-4 sm:mb-6">
                    {cards[expandedCard - 1].label}
                  </span>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-8 sm:mb-12 text-gray-900 leading-tight pr-8">
                    {cards[expandedCard - 1].title}
                  </h2>

                  {/* Service Video with Custom Fullscreen */}
                  <div className="rounded-lg overflow-hidden aspect-video mb-4 sm:mb-6 bg-gray-100 relative group">
                    <video
                      key={expandedCard}
                      ref={videoRef}
                      controls
                      controlsList="nodownload"
                      disablePictureInPicture={false}
                      playsInline
                      className="w-full h-full object-contain bg-white"
                      style={{ minHeight: '300px' }}
                      onContextMenu={(e) => e.preventDefault()}
                    >
                      <source src={cardVideos[expandedCard]} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                    {/* Custom Fullscreen Button */}
                    <button
                      onClick={handleFullscreen}
                      className="absolute top-3 right-3 z-20 bg-black/70 hover:bg-black/90 text-white p-2 rounded-lg transition-all shadow-lg"
                      title={isVideoFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                    >
                      {isVideoFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
                    </button>
                  </div>

                  {/* CSS-based Video Fullscreen Overlay */}
                  {isVideoFullscreen && (
                    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center">
                      <video
                        key={`fs-${expandedCard}`}
                        autoPlay
                        controls
                        controlsList="nodownload"
                        playsInline
                        className="w-full h-full object-contain"
                        onContextMenu={(e) => e.preventDefault()}
                      >
                        <source src={cardVideos[expandedCard]} type="video/mp4" />
                      </video>
                      {/* Exit Fullscreen Button */}
                      <button
                        onClick={handleFullscreen}
                        className="absolute top-4 right-4 z-[110] bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition-all shadow-lg backdrop-blur-sm"
                        title="Exit Fullscreen"
                      >
                        <Minimize className="w-6 h-6" />
                      </button>
                    </div>
                  )}

                  {/* Factsheet Download Button */}
                  <div className="mb-8 sm:mb-12">
                    <a
                      href={cardFactsheets[expandedCard]}
                      download={cardFactsheetNames[expandedCard]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-sm font-semibold rounded-lg transition-colors border border-gray-300"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Factsheet (PDF)</span>
                    </a>
                  </div>

                  {/* CARD 1: CONSULT */}
                  {expandedCard === 1 && (
                    <div className="space-y-6 sm:space-y-8">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">How We Walk Alongside You</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          At Kritrim-ai, we understand that stepping into AI can feel like navigating a vast landscape of possibilities. We come in not as consultants who hand you a generic playbook, but as a dedicated partner who sits with your team, learns your business, and co-creates a roadmap that fits your reality. Our pizza-size technical team blends seamlessly with your domain expertise.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Where MSMEs Often Find Themselves</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3">If any of these resonate, you are not alone — and you are already thinking in the right direction:</p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Exploring among many choices</strong> — The AI landscape is rich with options, and finding the right fit takes time</li>
                          <li><strong>Being thoughtful with budgets</strong> — You want to be sure your AI spend delivers tangible returns</li>
                          <li><strong>Working with a lean team</strong> — Specialised AI guidance can complement your team's strengths beautifully</li>
                          <li><strong>Seeking confidence before committing</strong> — You want to move forward with clarity</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">What You Receive</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Current State Assessment:</strong> A clear picture of your IT landscape, data readiness, and team capabilities</li>
                          <li><strong>Use Case Portfolio:</strong> AI opportunities ranked by impact and effort, tailored to your business</li>
                          <li><strong>Technical Architecture:</strong> A recommended approach that fits your scale and budget</li>
                          <li><strong>Implementation Roadmap:</strong> Step-by-step plan with realistic timelines and milestones</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">How We Work Together</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          <strong>Duration:</strong> A focused 4–6 week engagement<br/>
                          <strong>Your Team + Ours:</strong> A pizza-size squad of 2–3 AI specialists paired with your domain lead<br/>
                          <strong>Investment:</strong> Thoughtfully priced for MSME realities — a fraction of traditional consulting
                        </p>
                      </div>
                    </div>
                  )}

                  {/* CARD 2: ACCELERATE */}
                  {expandedCard === 2 && (
                    <div className="space-y-6 sm:space-y-8">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Why Sovereign AI Matters for Your Business</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          In a world where data regulations are evolving rapidly and customer trust is paramount, having AI solutions that respect your data boundaries is a competitive advantage. We help MSMEs build AI capabilities that keep sensitive data within your chosen infrastructure. Our pizza-size team works alongside yours to set up accelerators your team can own and evolve independently.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Where MSMEs Often Find Themselves</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3">These are common crossroads — and navigating them thoughtfully is a sign of maturity:</p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Weighing data privacy considerations</strong> — You want to leverage AI but are mindful about where your data travels</li>
                          <li><strong>Exploring low-code options</strong> — Your team is capable and curious, seeking tools that amplify their abilities</li>
                          <li><strong>Considering compliance requirements</strong> — GDPR, DPDPA, or industry standards are part of your landscape</li>
                          <li><strong>Seeking independence from vendor lock-in</strong> — You value the freedom to choose and adapt</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">What You Receive</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Sovereign AI Setup:</strong> AI models deployed within your infrastructure — your data never leaves your control</li>
                          <li><strong>Low-Code/No-Code Platform:</strong> Pre-configured tools for building AI workflows without complex code</li>
                          <li><strong>Compliance Framework:</strong> Practical guide ensuring regulatory requirements are met from day one</li>
                          <li><strong>Knowledge Transfer:</strong> Hands-on training so your team can manage and extend independently</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">How We Work Together</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          <strong>Duration:</strong> A focused 6–8 week engagement<br/>
                          <strong>Your Team + Ours:</strong> A pizza-size squad of 2–3 AI engineers paired with your IT and domain leads<br/>
                          <strong>Investment:</strong> Phased delivery so you see value at every milestone
                        </p>
                      </div>
                    </div>
                  )}

                  {/* CARD 3: VISION */}
                  {expandedCard === 3 && (
                    <div className="space-y-6 sm:space-y-8">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Why Vision AI Complements Your Quality Teams</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          Your quality inspectors are skilled professionals who take pride in their work. Vision AI gives them a tireless assistant that catches subtle defects even the most experienced eyes might miss after hours on the line. Our pizza-size team works with your quality leads to train models on your specific products, defect types, and standards.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Where MSMEs Often Find Themselves</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3">If these sound familiar, you are in good company — and there are practical paths forward:</p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Balancing speed with thoroughness</strong> — Your team does their best to inspect every piece while keeping up with volume</li>
                          <li><strong>Managing consistency across shifts</strong> — Maintaining uniform inspection across different shifts is an ongoing effort</li>
                          <li><strong>Documenting for compliance</strong> — Automating quality records would free your team for higher-value judgement calls</li>
                          <li><strong>Exploring predictive approaches</strong> — Catching defects earlier could save significant rework costs</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">What You Receive</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Custom Vision Model:</strong> AI trained on your products and quality standards — not a generic solution</li>
                          <li><strong>Edge Deployment:</strong> Models that run on-site with real-time results — no cloud dependency</li>
                          <li><strong>Quality Dashboard:</strong> Visual interface showing inspection results, trends, and insights</li>
                          <li><strong>Team Training:</strong> Hands-on sessions so your quality team can manage and retrain models</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">How We Work Together</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          <strong>Duration:</strong> A focused 8–12 week engagement<br/>
                          <strong>Your Team + Ours:</strong> A pizza-size squad of 2–3 vision AI specialists paired with your quality leads<br/>
                          <strong>Investment:</strong> Starting with a focused pilot on one product line, with clear metrics to justify expansion
                        </p>
                      </div>
                    </div>
                  )}

                  {/* CARD 4: AUTOMATE */}
                  {expandedCard === 4 && (
                    <div className="space-y-6 sm:space-y-8">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Why AI Agents Are a Natural Next Step</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          Your team is resourceful and hardworking. But when skilled people spend hours on data entry, document processing, or routine follow-ups, that is talent being underutilised. AI agents are not about replacing your team — they are about giving them digital colleagues that handle the repetitive work reliably, around the clock. Our pizza-size team integrates these agents into your existing workflows naturally.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Where MSMEs Often Find Themselves</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3">If these resonate, you are already thinking about the right solutions:</p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Talented people on routine tasks</strong> — Valuable expertise, but a significant portion of the day goes to systematic work</li>
                          <li><strong>Growing volume, steady headcount</strong> — Looking for ways to scale without proportionally increasing team size</li>
                          <li><strong>Consistency across processes</strong> — Every invoice, query, and report handled with the same care, every time</li>
                          <li><strong>Exploring intelligent automation</strong> — Curious about what AI agents could do for your specific operations</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">What You Receive</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Process Assessment:</strong> Identifying where AI agents add the most value with the least disruption</li>
                          <li><strong>Custom AI Agents:</strong> Purpose-built digital workers trained on your processes and business rules</li>
                          <li><strong>Workflow Integration:</strong> Seamless connection with your existing tools — ERP, CRM, email</li>
                          <li><strong>Team Enablement:</strong> Training to manage, adjust, and expand automation as needs evolve</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">How We Work Together</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          <strong>Duration:</strong> A focused 6–10 week engagement<br/>
                          <strong>Your Team + Ours:</strong> A pizza-size squad of 2–3 automation specialists paired with your operations leads<br/>
                          <strong>Investment:</strong> Starting with 2–3 high-impact processes, with clear ROI metrics to guide expansion
                        </p>
                      </div>
                    </div>
                  )}

                  {/* CARD 5: AI-CLAWBOT */}
                  {expandedCard === 5 && (
                    <div className="space-y-6 sm:space-y-8">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Why ClawBot Is Different</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          ClawBot is not a chatbot. It is an autonomous AI agent that understands your business processes, takes initiative, and gets work done — from processing documents to handling customer queries and generating reports. Think of it as a reliable team member who never sleeps, never takes shortcuts, and learns your preferences over time. Our pizza-size team configures ClawBot for your specific workflows.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Where MSMEs Often Find Themselves</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3">If these sound familiar, ClawBot might be exactly the kind of support your team needs:</p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Wearing many hats</strong> — Your team members juggle multiple roles, and some tasks could be handled by a capable digital colleague</li>
                          <li><strong>Scaling without scaling costs</strong> — You need more operational capacity but hiring for routine tasks does not make financial sense</li>
                          <li><strong>Seeking 24/7 responsiveness</strong> — Round-the-clock coverage would strengthen customer relationships</li>
                          <li><strong>Building for the agentic future</strong> — Jensen Huang at GTC 2026 spoke of 10 million digital workers — and you want that advantage</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">What You Receive</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Custom ClawBot Instance:</strong> Configured for your specific business processes and workflows</li>
                          <li><strong>Multi-Channel Integration:</strong> Works across email, WhatsApp, CRM — wherever your work happens</li>
                          <li><strong>Autonomous Task Execution:</strong> Not just suggestions — ClawBot takes action and reports back</li>
                          <li><strong>Human Oversight Dashboard:</strong> Full transparency with easy controls for your team to guide when needed</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">How We Work Together</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          <strong>Duration:</strong> A focused 4–6 week engagement<br/>
                          <strong>Your Team + Ours:</strong> A pizza-size squad of 2–3 AI agent specialists paired with your operations team<br/>
                          <strong>Investment:</strong> Subscription-based pricing — start with one department, expand as you see results
                        </p>
                      </div>
                    </div>
                  )}

                  {/* PROMINENT CTA SECTION — WhatsApp + Call */}
                  <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t-2 border-gray-200">
                    <p className="text-sm font-semibold text-gray-600 mb-4">Ready to explore? Let's have an open conversation — no pressure, no jargon.</p>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={`https://wa.me/916281145889?text=${encodeURIComponent(`Hello Kritrim-ai, I'm interested in your ${cards[expandedCard - 1].title} offering. I'd like to discuss how it could help my business.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 py-3 sm:py-4 bg-green-600 text-white text-sm sm:text-base font-bold tracking-wide hover:bg-green-700 transition-colors rounded-lg"
                      >
                        {whatsappSmallSvg}
                        <span>Chat on WhatsApp</span>
                      </a>
                      <a
                        href="tel:+916281145889"
                        className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 py-3 sm:py-4 bg-gray-900 text-white text-sm sm:text-base font-bold tracking-wide hover:bg-gray-800 transition-colors rounded-lg"
                      >
                        <Phone className="w-5 h-5" />
                        <span>Call +91 628 114 5889</span>
                      </a>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Floating WhatsApp + Back to Top */}
      <FloatingActions />
    </div>
  );
}
