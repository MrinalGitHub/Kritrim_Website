import { useState } from "react";
import { X } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Link, useLocation } from "wouter";
import { LOGO_URL, LOGO_URL_TRANSPARENT } from "@/lib/logo";

/**
 * DESIGN PHILOSOPHY: Minimalist, Clean, Professional
 * - Bold, large typography for hierarchy
 * - Minimal color accents (only when necessary)
 * - Fully responsive across mobile, tablet, desktop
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
    description: "Strategic AI roadmap and consulting to identify high-ROI use cases and accelerate your digital transformation journey.",
    backgroundColor: "bg-yellow-100",
    textColor: "text-gray-900",
  },
  {
    id: 2,
    label: "ACCELERATE",
    title: "Sovereign AI & LCNC Accelerators",
    description: "Deploy enterprise-grade AI within your infrastructure with complete data sovereignty and pre-built accelerators for rapid development.",
    backgroundColor: "bg-blue-200",
    textColor: "text-gray-900",
  },
  {
    id: 3,
    label: "VISION",
    title: "AI-Powered Visual Inspection",
    description: "Transform manufacturing quality control with computer vision and deep learning for real-time defect detection.",
    backgroundColor: "bg-red-200",
    textColor: "text-gray-900",
  },
  {
    id: 4,
    label: "AUTOMATE",
    title: "Agentic Process Automation",
    description: "Intelligent AI agents that handle complex, multi-step business processes with minimal human intervention and maximum accuracy.",
    backgroundColor: "bg-emerald-100",
    textColor: "text-gray-900",
  },
  {
    id: 5,
    label: "AI-CLAWBOT",
    title: "ClawBot Strategy & Development",
    description: "Deploy autonomous AI agents on your own infrastructure — self-hosted, privacy-first, multi-channel ClawBot systems that work 24/7 while you sleep.",
    backgroundColor: "bg-purple-100",
    textColor: "text-gray-900",
  },
];

const cardVideos: Record<number, string> = {
  1: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/tile-consult-final_03555d2f.mp4",
  2: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/tile-accelerate-final_f1565031.mp4",
  3: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/tile-vision-final_d59cde7c.mp4",
  4: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/tile-automate-final_d4db3773.mp4",
  5: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/clawbot-v10-raw_3f7ea3d0.mp4"
};

const whatsappSvg = (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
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

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* HEADER */}
      <header className="bg-gray-50 border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-4 sm:py-6 lg:py-8">
          {/* Top Row: Brand + Logo */}
          <div className="flex justify-between items-center mb-4 sm:mb-6 lg:mb-8">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold tracking-widest text-gray-900">KRITRIM.AI ©</span>
            </div>
            <div></div>
          </div>

          {/* Navigation Row */}
          <div className="flex justify-between items-center">
            <nav className="flex gap-6 sm:gap-8 lg:gap-12">
              <Link href="/about" className="text-xs font-bold tracking-widest text-gray-900 hover:text-gray-600">
                ABOUT US
              </Link>
              <Link href="/resources" className="text-xs font-bold tracking-widest text-gray-900 hover:text-gray-600">
                RESOURCES
              </Link>
            </nav>
            {isAuthenticated ? (
              <button className="text-xs font-bold tracking-widest text-gray-900 hover:text-gray-600" onClick={handleLogout}>
                LOGOUT
              </button>
            ) : (
              <Link href="/login" className="text-xs font-bold tracking-widest text-gray-900 hover:text-gray-600">
                LOGIN
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="bg-gray-50 border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2">
              {/* Main Headline */}
              <h1 className="text-4xl sm:text-6xl lg:text-8xl xl:text-9xl font-black leading-tight mb-8 sm:mb-12 lg:mb-16 text-gray-900 tracking-tight" style={{fontSize: 'clamp(2.5rem, 7vw, 90px)'}}>
                Your AI Partner for Pilots & PoCs
              </h1>

              {/* Large Number with Description */}
              <div className="mb-8">
                <div className="flex items-baseline gap-2 mb-4 sm:mb-8">
                  <span className="font-light text-gray-300 tracking-tighter" style={{
                    WebkitTextStroke: "2px #999",
                    paintOrder: "stroke fill",
                    fontSize: 'clamp(60px, 12vw, 170px)'
                  }}>
                    $9,402
                  </span>
                  <span className="text-3xl sm:text-4xl lg:text-6xl font-black text-gray-900">
                    .52
                  </span>
                </div>

                {/* Bottom Labels */}
                <div className="flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-4 mb-4 sm:mb-8">
                  <span className="text-xs font-bold tracking-widest text-gray-600">
                    BASED ON 100+ MSME TRANSFORMATIONS
                  </span>
                  <span className="text-xs font-bold tracking-widest text-gray-600">
                    AVERAGE MVP SAVINGS
                  </span>
                </div>

                <p className="text-sm text-gray-700 leading-relaxed max-w-md">
                  Kritrim.ai rationalises your AI effort for best productive use of experimentation currency.
                </p>
              </div>
            </div>

            {/* Right Column - Logo Display (top-right aligned) */}
            <div className="hidden lg:flex col-span-1 justify-end items-start">
              <img src={LOGO_URL_TRANSPARENT} alt="KriTrim-ai" className="w-48 h-48 xl:w-56 xl:h-56 object-contain opacity-90 drop-shadow-lg" />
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

      {/* BOTTOM SECTION - Split Layout */}
      <section className="bg-white border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 min-h-96">
            {/* Left Column - Contact Form */}
            <div className="bg-white p-6 sm:p-8 lg:p-12 md:border-r border-gray-300 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold tracking-widest text-gray-600 block mb-4 sm:mb-6">
                  GET STARTED
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-8 sm:mb-12 text-gray-900 leading-tight">
                  START YOUR DISCUSSION FOR AI OPTIMISATION.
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
                    placeholder="Requirement Brief *"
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
                  className="w-full py-4 bg-gray-900 text-white font-bold tracking-wide hover:bg-gray-800 transition-colors disabled:opacity-50"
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
                    <img src={LOGO_URL} alt="KriTrim-ai" className="h-24 w-24 sm:h-28 sm:w-28 lg:h-32 lg:w-32 object-contain" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold tracking-widest text-white">KRITRIM.AI</h3>
                  <p className="text-xs text-gray-400 mt-1">Your AI Partner for Pilots & PoCs</p>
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

      {/* EXPANDED CARD MODAL */}
      {expandedCard !== null && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-2 sm:p-4">
          <div className="bg-white rounded-lg max-w-5xl w-full max-h-[95vh] sm:max-h-[92vh] overflow-y-auto relative">
            {/* Close Button */}
            <button
              onClick={handleCloseExpanded}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-900" />
            </button>

            {/* Expanded Content */}
            <div className="p-6 sm:p-10 lg:p-16">
              {expandedCard && (
                <>
                  <span className="text-xs font-bold tracking-widest text-gray-600 block mb-4 sm:mb-6">
                    {cards[expandedCard - 1].label}
                  </span>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-8 sm:mb-12 text-gray-900 leading-tight pr-8">
                    {cards[expandedCard - 1].title}
                  </h2>

                  {/* Service Video */}
                  <div className="rounded-lg overflow-hidden aspect-video mb-8 sm:mb-12 bg-gray-100">
                    <video
                      key={expandedCard}
                      controls
                      controlsList="nodownload"
                      playsInline
                      className="w-full h-full object-contain bg-white"
                      style={{ minHeight: '300px' }}
                      onContextMenu={(e) => e.preventDefault()}
                    >
                      <source src={cardVideos[expandedCard]} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>

                  {/* CARD 1: CONSULT */}
                  {expandedCard === 1 && (
                    <div className="space-y-6 sm:space-y-8">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Purpose of the Accelerator</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          Kritrim serves as your trusted strategic advisor on the journey to successful AI adoption and digital transformation. Our comprehensive consulting framework creates a clear, actionable AI landscape and roadmap for your enterprise, aligned with your business objectives and organizational capabilities.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Business Problem It Solves</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li>Lack of clarity on where to start with AI initiatives</li>
                          <li>Difficulty identifying high-ROI AI use cases</li>
                          <li>Uncertainty about technical feasibility and resource requirements</li>
                          <li>Misalignment between business goals and AI strategy</li>
                          <li>Risk of investing in AI projects without clear outcomes</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Possible Benefits</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Strategic Clarity:</strong> Detailed AI roadmap with phased implementation plan</li>
                          <li><strong>Risk Mitigation:</strong> Comprehensive feasibility assessment before major investments</li>
                          <li><strong>Stakeholder Alignment:</strong> C-level to technical team buy-in on AI strategy</li>
                          <li><strong>ROI Focus:</strong> Prioritized use cases with clear business value</li>
                          <li><strong>Faster Time-to-Value:</strong> Seamless transition from strategy to execution</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">How It Accelerates IP Creation & Revenue Streams</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                          Through our intensive 4-6 week engagement, we identify proprietary AI opportunities unique to your business that can become competitive differentiators. We help you:
                        </p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li>Discover AI applications that create new product/service offerings</li>
                          <li>Identify automation opportunities that reduce costs and improve margins</li>
                          <li>Build internal AI capabilities that become organizational assets</li>
                          <li>Create data-driven decision frameworks that compound value over time</li>
                          <li>Establish governance structures that enable rapid, compliant innovation</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Engagement Model</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3">
                          <strong>Duration:</strong> 4-6 weeks intensive deep-dive
                        </p>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-2"><strong>Deliverables:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li>Current state assessment (IT landscape, data maturity, organizational readiness)</li>
                          <li>Prioritized use case portfolio with ROI projections</li>
                          <li>Technical architecture recommendations</li>
                          <li>Phased implementation roadmap</li>
                          <li>Resource requirements and risk mitigation strategies</li>
                        </ul>
                      </div>
                      {/* CTA */}
                      <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-300">
                        <a
                          href="https://wa.me/916281145889?text=Hello%20Kritrim-ai%2C%20I%27m%20interested%20in%20your%20AI%20Strategy%20%26%20Consulting%20services.%20I%27d%20like%20to%20get%20a%20free%20AI%20assessment%20for%20my%20business."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-green-600 text-white font-bold tracking-wide hover:bg-green-700 transition-colors rounded-lg w-full sm:w-auto"
                        >
                          {whatsappSvg}
                          <span>Get Your Free AI Assessment</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {/* CARD 2: ACCELERATE */}
                  {expandedCard === 2 && (
                    <div className="space-y-6 sm:space-y-8">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Purpose of the Accelerator</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          Kritrim's Sovereign AI solutions provide robust security, complete data sovereignty, and regulatory compliance while our LCNC accelerators dramatically reduce development time for AI-powered applications. We deploy enterprise-grade AI entirely within your infrastructure, ensuring sensitive data never leaves your control.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Business Problem It Solves</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Data Privacy Concerns:</strong> Stringent regulations (GDPR, CCPA, HIPAA) limiting cloud AI adoption</li>
                          <li><strong>Security Requirements:</strong> Need for on-premise or private cloud AI deployment</li>
                          <li><strong>Development Speed:</strong> Long timelines for building AI features from scratch</li>
                          <li><strong>Technical Complexity:</strong> Shortage of AI expertise for custom development</li>
                          <li><strong>Compliance Risk:</strong> Potential violations from using third-party AI services with sensitive data</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Possible Benefits</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Complete Data Control:</strong> AI models run entirely within your infrastructure</li>
                          <li><strong>Regulatory Compliance:</strong> Full adherence to GDPR, CCPA, HIPAA, and regional laws</li>
                          <li><strong>Faster Development:</strong> Pre-built AI components reduce time-to-market by 60-70%</li>
                          <li><strong>Cost Efficiency:</strong> Reusable accelerators lower development costs significantly</li>
                          <li><strong>Transparency:</strong> Open-source based solutions that are fully auditable</li>
                          <li><strong>Customization:</strong> Fine-tuned models optimized for your specific domain</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">How It Accelerates IP Creation & Revenue Streams</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3"><strong>Sovereign AI Component:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed mb-4 text-sm sm:text-base">
                          <li>Build proprietary AI models trained on your confidential data without privacy concerns</li>
                          <li>Create competitive moats through domain-specific AI that competitors cannot replicate</li>
                          <li>Enable new service offerings for privacy-conscious markets (government, healthcare, finance)</li>
                          <li>Develop internal AI platforms that become strategic organizational assets</li>
                        </ul>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3"><strong>LCNC Accelerators Component:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li>Rapid prototyping of AI-powered MVPs for new revenue streams</li>
                          <li>Quick integration of intelligent features (sentiment analysis, predictive modeling, NLP) into existing products</li>
                          <li>Empower citizen developers to build AI applications, multiplying innovation capacity</li>
                          <li>Reduce dependency on scarce AI talent, lowering operational costs</li>
                          <li>Create reusable AI components that compound value across multiple projects</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Key Capabilities</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-2"><strong>Sovereign AI:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed mb-4 text-sm sm:text-base">
                          <li>Secure document intelligence and extraction</li>
                          <li>Private internal chatbots and knowledge management</li>
                          <li>Compliant agentic workflows</li>
                          <li>Automated decision support systems</li>
                        </ul>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-2"><strong>LCNC Accelerators:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed text-sm sm:text-base">
                          <li>Pre-built AI components for Pega, OutSystems, Mendix, Camunda</li>
                          <li>Sentiment analysis, anomaly detection, recommendation engines</li>
                          <li>Natural language understanding and intelligent document processing</li>
                          <li>Professional model fine-tuning services</li>
                        </ul>
                      </div>
                      {/* CTA */}
                      <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-300">
                        <a
                          href="https://wa.me/916281145889?text=Hello%20Kritrim-ai%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20Sovereign%20AI%20%26%20LCNC%20Accelerators.%20I%27m%20interested%20in%20getting%20a%20free%20AI%20assessment%20for%20my%20organization."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-green-600 text-white font-bold tracking-wide hover:bg-green-700 transition-colors rounded-lg w-full sm:w-auto"
                        >
                          {whatsappSvg}
                          <span>Get Your Free AI Assessment</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {/* CARD 3: VISION */}
                  {expandedCard === 3 && (
                    <div className="space-y-6 sm:space-y-8">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Purpose of the Accelerator</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          Kritrim transforms manufacturing quality control by integrating cutting-edge computer vision and deep learning directly into production lines. Our intelligent platform automates defect detection in real-time with exceptional accuracy, seamlessly integrating with existing Manufacturing Execution Systems (MES).
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Business Problem It Solves</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Manual Inspection Bottlenecks:</strong> Slow, labor-intensive quality control processes</li>
                          <li><strong>Inconsistent Quality:</strong> Human error and fatigue leading to missed defects</li>
                          <li><strong>High Scrap Rates:</strong> Late detection of defects causing material waste</li>
                          <li><strong>Warranty Claims:</strong> Defective products reaching customers</li>
                          <li><strong>Production Downtime:</strong> Delays from manual inspection processes</li>
                          <li><strong>Limited Traceability:</strong> Difficulty tracking defect patterns and root causes</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Possible Benefits</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Dramatic Time Savings:</strong> 70-90% reduction in manual inspection time</li>
                          <li><strong>Superior Accuracy:</strong> 95%+ defect detection rate (vs. 80-85% human accuracy)</li>
                          <li><strong>Cost Reduction:</strong> Lower scrap rates, reduced warranty claims, decreased labor costs</li>
                          <li><strong>Real-Time Quality:</strong> Immediate corrective actions prevent defect propagation</li>
                          <li><strong>Enhanced Reputation:</strong> Consistent product quality strengthens brand value</li>
                          <li><strong>Continuous Improvement:</strong> Actionable insights through intuitive dashboards</li>
                          <li><strong>Scalability:</strong> Easily replicate across multiple production lines and facilities</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">How It Accelerates IP Creation & Revenue Streams</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3"><strong>Internal IP Development:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed mb-4 text-sm sm:text-base">
                          <li>Build proprietary defect detection models trained on your unique products</li>
                          <li>Create competitive advantage through superior quality control capabilities</li>
                          <li>Develop domain expertise in vision AI that becomes organizational knowledge</li>
                          <li>Generate valuable datasets that improve models over time (data moat)</li>
                        </ul>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3"><strong>New Revenue Opportunities:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Quality-as-a-Service:</strong> Offer premium quality tiers with vision-verified products</li>
                          <li><strong>Reduced Costs = Better Margins:</strong> Lower scrap and rework costs directly improve profitability</li>
                          <li><strong>Faster Time-to-Market:</strong> Accelerated inspection enables higher production throughput</li>
                          <li><strong>New Market Entry:</strong> Meet stringent quality requirements for premium markets</li>
                          <li><strong>Licensing Potential:</strong> Proprietary inspection models can be licensed to partners/suppliers</li>
                          <li><strong>Consulting Revenue:</strong> Internal expertise can become external consulting services</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Technical Capabilities</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-2"><strong>Defect Detection Range:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed mb-4 text-sm sm:text-base">
                          <li>Microscopic cracks and surface imperfections</li>
                          <li>Incorrect assembly sequences</li>
                          <li>Packaging errors and label defects</li>
                          <li>Dimensional variations</li>
                          <li>Color and texture anomalies</li>
                        </ul>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-2"><strong>Integration:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed text-sm sm:text-base">
                          <li>Seamless MES integration</li>
                          <li>Real-time production line deployment</li>
                          <li>Intuitive dashboard for immediate action</li>
                          <li>Comprehensive quality analytics and reporting</li>
                        </ul>
                      </div>
                      {/* CTA */}
                      <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-300">
                        <a
                          href="https://wa.me/916281145889?text=Hello%20Kritrim-ai%2C%20I%20want%20to%20discuss%20AI-Powered%20Visual%20Inspection%20for%20my%20manufacturing%20operations.%20I%27d%20like%20to%20get%20a%20free%20AI%20assessment."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-green-600 text-white font-bold tracking-wide hover:bg-green-700 transition-colors rounded-lg w-full sm:w-auto"
                        >
                          {whatsappSvg}
                          <span>Get Your Free AI Assessment</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {/* CARD 4: AUTOMATE */}
                  {expandedCard === 4 && (
                    <div className="space-y-6 sm:space-y-8">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Purpose of the Accelerator</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          Kritrim's intelligent AI agents represent the next generation of business process automation, designed to handle complex, multi-step business processes with minimal human intervention while maintaining high accuracy and reliability. These sophisticated agents drive significant operational efficiencies, reduce processing times, lower operational costs, and free up your valuable team members to focus on strategic, high-value work that requires human creativity and judgment.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Business Problem It Solves</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Manual Process Overload:</strong> Repetitive, time-consuming tasks draining team productivity</li>
                          <li><strong>Human Error in Complex Workflows:</strong> Multi-step processes prone to mistakes and inconsistencies</li>
                          <li><strong>Operational Bottlenecks:</strong> Slow processing times delaying business outcomes</li>
                          <li><strong>Scaling Limitations:</strong> Inability to handle increasing workloads without proportional headcount</li>
                          <li><strong>Cross-System Fragmentation:</strong> Data silos and disconnected workflows across enterprise systems</li>
                          <li><strong>Exception Handling Gaps:</strong> Lack of intelligent routing and escalation for edge cases</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Possible Benefits</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Dramatic Efficiency Gains:</strong> Automate end-to-end processes that previously required multiple human touchpoints</li>
                          <li><strong>Reduced Processing Times:</strong> Tasks completed in minutes instead of hours or days</li>
                          <li><strong>Lower Operational Costs:</strong> Significant reduction in manual labor for routine processes</li>
                          <li><strong>Higher Accuracy:</strong> Consistent, error-free execution of complex business rules</li>
                          <li><strong>24/7 Operations:</strong> AI agents work continuously without fatigue or downtime</li>
                          <li><strong>Intelligent Escalation:</strong> Adaptive exception handling ensures edge cases are routed correctly</li>
                          <li><strong>Scalability:</strong> Handle 10x workload increases without proportional resource growth</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">How It Accelerates IP Creation & Revenue Streams</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3"><strong>Proprietary Agent Development:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed mb-4 text-sm sm:text-base">
                          <li>Build custom AI agents trained on your unique business processes and domain expertise</li>
                          <li>Create industry-specific "agent families" that become competitive differentiators</li>
                          <li>Develop reusable automation patterns that compound value across departments</li>
                          <li>Generate proprietary workflow intelligence that competitors cannot replicate</li>
                        </ul>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3"><strong>New Revenue Opportunities:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Automation-as-a-Service:</strong> Package proven agent workflows for industry peers</li>
                          <li><strong>Operational Excellence:</strong> Freed-up teams can focus on revenue-generating innovation</li>
                          <li><strong>Faster Service Delivery:</strong> Accelerated processing enables premium service tiers</li>
                          <li><strong>Data-Driven Insights:</strong> Agent activity generates valuable operational intelligence</li>
                          <li><strong>Partner Ecosystem:</strong> License domain-specific agents to supply chain partners</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Key Capabilities</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-2"><strong>Core Agent Functions:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed mb-4 text-sm sm:text-base">
                          <li>End-to-end document processing and classification</li>
                          <li>Complex customer service workflows spanning multiple systems</li>
                          <li>Cross-system data reconciliation and validation</li>
                          <li>Intelligent routing and escalation</li>
                          <li>Adaptive exception handling</li>
                        </ul>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-2"><strong>Industry Focus:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed text-sm sm:text-base">
                          <li>BFSI: Claims processing, compliance workflows, KYC automation</li>
                          <li>Healthcare: Patient intake, billing reconciliation, regulatory reporting</li>
                          <li>Manufacturing: Supply chain orchestration, quality documentation, vendor management</li>
                          <li>Retail: Order fulfillment, returns processing, inventory reconciliation</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Engagement Approach</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          We take a collaborative approach, partnering closely with our clients to co-build transformative solutions. Starting with flexible, industry-agnostic prototypes that can be rapidly customized and tailored to specific vertical markets and unique business requirements. Our strategic vision is to develop and deploy specialized "agent families" for key industries, delivering pre-trained, domain-specific expertise and industry best practices out of the box, dramatically reducing time-to-value.
                        </p>
                      </div>
                      {/* CTA */}
                      <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-300">
                        <a
                          href="https://wa.me/916281145889?text=Hello%20Kritrim-ai%2C%20I%27m%20interested%20in%20your%20Agentic%20Process%20Automation%20solutions.%20I%27d%20like%20to%20get%20a%20free%20AI%20assessment%20for%20my%20business%20processes."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-green-600 text-white font-bold tracking-wide hover:bg-green-700 transition-colors rounded-lg w-full sm:w-auto"
                        >
                          {whatsappSvg}
                          <span>Get Your Free AI Assessment</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {/* CARD 5: AI-CLAWBOT */}
                  {expandedCard === 5 && (
                    <div className="space-y-6 sm:space-y-8">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Purpose of the Accelerator</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          Kritrim-ai's ClawBot Strategy & Development offering helps MSMEs and enterprises deploy autonomous AI agents on their own infrastructure. Inspired by the open-source ClawBot/OpenClaw movement, we design, build, and deploy self-hosted AI agent systems that operate 24/7 across multiple communication channels — WhatsApp, Slack, Telegram, Discord — executing real tasks autonomously while maintaining complete data sovereignty and privacy.
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Business Problem It Solves</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Cloud Dependency Trap:</strong> Sensitive business data flowing through third-party AI servers with no control</li>
                          <li><strong>Reactive AI Limitations:</strong> Current chatbots only respond to questions — they cannot initiate, monitor, or execute autonomously</li>
                          <li><strong>Fragmented Communication:</strong> AI assistants locked to single platforms, forcing context-switching</li>
                          <li><strong>Scaling Knowledge Work:</strong> Inability to automate complex, multi-step workflows that require judgment</li>
                          <li><strong>AI Talent Shortage:</strong> Difficulty building and maintaining autonomous agent infrastructure in-house</li>
                          <li><strong>Vendor Lock-in:</strong> Dependence on proprietary AI platforms with unpredictable pricing and terms</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Possible Benefits</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Complete Data Sovereignty:</strong> Every conversation, file, and workflow stays on infrastructure you own — no corporate servers mining your interactions</li>
                          <li><strong>Genuine Task Execution:</strong> Unlike chatbots that merely suggest actions, ClawBot directly executes — shell commands, code, browser control, file management, and system orchestration</li>
                          <li><strong>Unified Multi-Channel Presence:</strong> Communicate through WhatsApp during commutes, Telegram at your desk, Slack at work — with seamless conversation continuity</li>
                          <li><strong>24/7 Autonomous Operations:</strong> AI agents that work while you sleep — monitoring, processing, and executing without human prompting</li>
                          <li><strong>Model-Agnostic Freedom:</strong> Choose your AI backbone — Claude, GPT-4, or completely free local models via Ollama — switch providers without reconfiguring</li>
                          <li><strong>Extensible Skills Ecosystem:</strong> Access 565+ community-developed skills or build custom integrations for your unique requirements</li>
                          <li><strong>Defense-Grade Security:</strong> Sandboxed execution, granular permissions, and user-defined trust boundaries — open-source and fully auditable</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">How It Accelerates IP Creation & Revenue Streams</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3"><strong>Autonomous Agent Development:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed mb-4 text-sm sm:text-base">
                          <li>Build proprietary ClawBot agents trained on your unique business processes and domain expertise</li>
                          <li>Create custom skill libraries that become competitive differentiators in your industry</li>
                          <li>Develop multi-agent orchestration systems where specialized agents collaborate on complex workflows</li>
                          <li>Generate proprietary workflow intelligence that compounds value over time</li>
                        </ul>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3"><strong>New Revenue Opportunities:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed text-sm sm:text-base">
                          <li><strong>Agent-as-a-Service:</strong> Package proven ClawBot configurations for industry peers and partners</li>
                          <li><strong>Operational Excellence:</strong> Freed-up teams focus on revenue-generating innovation while agents handle routine execution</li>
                          <li><strong>Faster Engineering Cycles:</strong> Engineers start their day with code already written, tested, and security-scanned by AI agents</li>
                          <li><strong>Privacy-Premium Markets:</strong> Serve government, healthcare, and finance clients who demand on-premise AI</li>
                          <li><strong>Consulting Revenue:</strong> Internal ClawBot expertise becomes external consulting and implementation services</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Key Capabilities</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-2"><strong>Core ClawBot Functions:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed mb-4 text-sm sm:text-base">
                          <li>Autonomous code generation, testing, and deployment (Crab Agents)</li>
                          <li>Multi-channel communication orchestration (WhatsApp, Slack, Telegram, Discord, 15+ platforms)</li>
                          <li>Intelligent inbox management — email categorization, context-aware drafting, and automated responses</li>
                          <li>DevOps automation — PR reviews, deployments, system monitoring, and troubleshooting</li>
                          <li>Data analysis — spreadsheet processing, visual reports, and insight extraction</li>
                          <li>Temporal orchestration — natural language scheduling, conditional reminders, timezone coordination</li>
                        </ul>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-2"><strong>Enterprise Architecture:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed text-sm sm:text-base">
                          <li>Gateway-centric control plane with distributed node system</li>
                          <li>Docker containerization for secure, isolated deployment</li>
                          <li>WebSocket-based real-time communication</li>
                          <li>Markdown-backed persistent memory across sessions</li>
                          <li>Tailscale integration for secure remote access</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Engagement Approach</h3>
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          Our ClawBot engagements follow a proven three-phase approach. We begin with a <strong>Discovery Sprint</strong> (2 weeks) to assess your communication workflows, identify high-impact automation opportunities, and design your agent architecture. Next, we execute a <strong>Build & Deploy Phase</strong> (4-6 weeks) where our pizza-size team deploys your self-hosted ClawBot infrastructure, develops custom skills, and integrates with your existing systems. Finally, we provide <strong>Optimization & Scale</strong> support to fine-tune agent performance, expand capabilities, and train your team to manage and extend the system independently. The target operating model: humans design, critique, and decide; AI writes the syntax and stitches systems together.
                        </p>
                      </div>
                      {/* CTA */}
                      <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-300">
                        <a
                          href="https://wa.me/916281145889?text=Hello%20Kritrim-ai%2C%20I%27m%20interested%20in%20your%20AI-ClawBot%20Strategy%20%26%20Development%20services.%20I%27d%20like%20to%20discuss%20deploying%20autonomous%20AI%20agents%20for%20my%20business."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-green-600 text-white font-bold tracking-wide hover:bg-green-700 transition-colors rounded-lg w-full sm:w-auto"
                        >
                          {whatsappSvg}
                          <span>Get Your Free ClawBot Assessment</span>
                        </a>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
