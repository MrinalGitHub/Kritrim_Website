import { useState } from "react";
import { X } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

/**
 * DESIGN PHILOSOPHY: Minimalist, Clean, Professional
 * CRITICAL: Match exact proportions and sizing from PDF template
 * - Hero headline: EXTREMELY LARGE (80-100px)
 * - Large numbers: 90-120px
 * - Generous whitespace and breathing room
 * - Bold, large typography for hierarchy
 * - Minimal color accents (only when necessary)
 * - No flashy colors - strictly minimal aesthetic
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
    title: "Connect for free consultation over your current AS-IS process.",
    description: "Placeholder description for card 1",
    backgroundColor: "bg-yellow-100",
    textColor: "text-gray-900",
  },
  {
    id: 2,
    label: "ACCELERATE",
    title: "Sovereign AI Accelerators & Enablers.",
    description: "Placeholder description for card 2",
    backgroundColor: "bg-blue-200",
    textColor: "text-gray-900",
  },
  {
    id: 3,
    label: "VISION",
    title: "Vision AI based solutions for Inspection and Fault Detection.",
    description: "Placeholder description for card 3",
    backgroundColor: "bg-red-200",
    textColor: "text-gray-900",
  },
];

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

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
        <div className="max-w-7xl mx-auto px-12 py-8">
            {/* Top Row: Brand Name */}
          <div className="flex justify-between items-center mb-8">
            <div className="text-xs font-bold tracking-widest text-gray-900">
              KRITRIM.AI ©
            </div>
            {/* Empty space for balance */}
            <div></div>
          </div>

          {/* Navigation Row */}
          <div className="flex justify-between items-center">
            <nav className="flex gap-12">
              <a href="#" className="text-xs font-bold tracking-widest text-gray-900 hover:text-gray-600">
                ABOUT US
              </a>
              <a href="#" className="text-xs font-bold tracking-widest text-gray-900 hover:text-gray-600">
                RESOURCES
              </a>
            </nav>
            <button className="text-xs font-bold tracking-widest text-gray-900 hover:text-gray-600">
              LOGIN
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="bg-gray-50 border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-12 py-24">
          <div className="grid grid-cols-3 gap-16">
            {/* Left Column - Main Content (2/3 width) */}
            <div className="col-span-2">
              {/* Main Headline - EXTREMELY LARGE */}
              <h1 className="text-9xl font-black leading-tight mb-16 text-gray-900 tracking-tight" style={{fontSize: '90px'}}>
                Your AI Partner for Pilots & PoCs
              </h1>

              {/* Large Number with Description */}
              <div className="mb-8">
                <div className="flex items-baseline gap-2 mb-8">
                  {/* Outlined number */}
                  <span className="text-8xl font-light text-gray-300 tracking-tighter" style={{
                    WebkitTextStroke: "2px #999",
                    paintOrder: "stroke fill", fontSize: '170px'
                  }}>
                    $9,402
                  </span>
                  {/* Bold decimal */}
                  <span className="text-6xl font-black text-gray-900">
                    .52
                  </span>
                </div>

                {/* Bottom Labels - Below the Large Number */}
                <div className="flex justify-between items-start mb-8">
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

            {/* Right Column - Whitespace (1/3 width) */}
            <div className="col-span-1 bg-white rounded-sm"></div>
          </div>
        </div>
      </section>

      {/* THREE CARDS SECTION */}
      <section className="bg-white border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-0">
          <div className="grid grid-cols-3 gap-0 h-80">
            {cards.map((card, index) => (
              <div
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                className={`${card.backgroundColor} ${card.textColor} p-8 cursor-pointer transition-all hover:opacity-80 ${
                  index !== cards.length - 1 ? "border-r border-gray-400" : ""
                } flex flex-col justify-between`}
              >
                <div>
                  <span className="text-xs font-bold tracking-widest text-gray-700 block mb-4">
                    {card.label}
                  </span>
                  <h3 className="text-xl font-bold mb-4 leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-sm text-gray-800 mb-4">
                    {card.description}
                  </p>
                </div>
                <div className="text-5xl font-light text-gray-400">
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
          <div className="grid grid-cols-2 gap-0 min-h-96">
            {/* Left Column - Email CTA */}
            <div className="bg-white p-12 border-r border-gray-300 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold tracking-widest text-gray-600 block mb-6">
                  GET STARTED
                </span>
                <h2 className="text-5xl font-black mb-12 text-gray-900 leading-tight">
                  START YOUR DISCUSSION FOR AI OPTIMISATION.
                </h2>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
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

                {/* Email Field */}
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

                {/* Phone Field (Optional) */}
                <div className="border-b-2 border-gray-300 pb-2">
                  <input
                    type="tel"
                    placeholder="Phone Number (Optional)"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-transparent text-sm font-medium text-gray-900 placeholder-gray-500 focus:outline-none"
                  />
                </div>

                {/* Requirement Brief */}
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

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitMutation.isPending}
                  className="w-full bg-gray-900 text-white py-4 px-8 font-bold tracking-wide hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitMutation.isPending ? "SUBMITTING..." : "SUBMIT"}
                </button>

                {/* WhatsApp Contact */}
                <div className="pt-4 border-t border-gray-300">
                  <p className="text-xs text-gray-600 mb-3 text-center">OR CONNECT DIRECTLY</p>
                  <a
                    href="https://wa.me/919029019991?text=Hello%20Kritrim.ai%2C%20I%20would%20like%20to%20discuss%20AI%20solutions%20for%20my%20business."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 text-gray-900 hover:text-green-600 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    <span className="text-sm font-bold">+91 902 901 9991</span>
                  </a>
                </div>
              </form>
            </div>

            {/* Right Column - Company Info */}
            <div className="bg-gray-900 text-white p-12 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold tracking-widest mb-8">
                  KRITRIM.AI
                </h3>
                <div className="text-sm space-y-2 leading-relaxed">
                  <p>Kalinga Block, RV Avaneendra</p>
                  <p>Hyderabad</p>
                </div>
              </div>
              <p className="text-xs text-gray-500">© 2026</p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPANDED CARD MODAL */}
      {expandedCard !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto relative">
            {/* Close Button */}
            <button
              onClick={handleCloseExpanded}
              className="absolute top-6 right-6 z-10 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-gray-900" />
            </button>

            {/* Expanded Content */}
            <div className="p-16">
              {expandedCard && (
                <>
                  <span className="text-xs font-bold tracking-widest text-gray-600 block mb-6">
                    {cards[expandedCard - 1].label}
                  </span>
                  <h2 className="text-5xl font-black mb-12 text-gray-900 leading-tight">
                    {cards[expandedCard - 1].title}
                  </h2>

                  {/* Video Placeholder */}
                  <div className="bg-gray-200 rounded-lg aspect-video mb-12 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-gray-400 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <p className="text-gray-700 font-semibold">Video Placeholder</p>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">Solution Overview</h3>
                      <p className="text-base text-gray-700 leading-relaxed">
                        This is a placeholder for the detailed use-case description. Here you will find information about how this solution works, its benefits, and implementation details.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">Key Features</h3>
                      <ul className="list-disc list-inside text-gray-700 space-y-2">
                        <li>Feature 1 - Placeholder</li>
                        <li>Feature 2 - Placeholder</li>
                        <li>Feature 3 - Placeholder</li>
                      </ul>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button className="mt-12 px-8 py-4 bg-gray-900 text-white font-bold tracking-wide hover:bg-gray-800 transition-colors">
                    LEARN MORE
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
