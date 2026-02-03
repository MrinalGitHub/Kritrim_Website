import { useState } from "react";
import { X } from "lucide-react";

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
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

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
            {/* Top Row: Logo and Brand Name */}
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-4">
              {/* Kritrim Logo - Larger, 2x size */}
              <div className="w-20 h-20 flex items-center justify-center flex-shrink-0">
                <img src="/kritrim-logo.png" alt="Kritrim.ai" className="w-20 h-20 object-contain" />
              </div>
              <div className="text-xs font-bold tracking-widest text-gray-900">
                KRITRIM.AI ©
              </div>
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
              <div className="flex items-center gap-4 border-b-2 border-gray-900 pb-4">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="flex-1 bg-transparent text-sm font-medium text-gray-900 placeholder-gray-500 focus:outline-none"
                />
                <button className="text-gray-900 hover:text-gray-600 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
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
