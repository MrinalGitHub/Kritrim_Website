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

                  {/* Solution Brief Content */}
                  {expandedCard === 1 && (
                    <div className="space-y-8">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Purpose of the Accelerator</h3>
                        <p className="text-base text-gray-700 leading-relaxed">
                          Kritrim serves as your trusted strategic advisor on the journey to successful AI adoption and digital transformation. Our comprehensive consulting framework creates a clear, actionable AI landscape and roadmap for your enterprise, aligned with your business objectives and organizational capabilities.
                        </p>
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Business Problem It Solves</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed">
                          <li>Lack of clarity on where to start with AI initiatives</li>
                          <li>Difficulty identifying high-ROI AI use cases</li>
                          <li>Uncertainty about technical feasibility and resource requirements</li>
                          <li>Misalignment between business goals and AI strategy</li>
                          <li>Risk of investing in AI projects without clear outcomes</li>
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Possible Benefits</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed">
                          <li><strong>Strategic Clarity:</strong> Detailed AI roadmap with phased implementation plan</li>
                          <li><strong>Risk Mitigation:</strong> Comprehensive feasibility assessment before major investments</li>
                          <li><strong>Stakeholder Alignment:</strong> C-level to technical team buy-in on AI strategy</li>
                          <li><strong>ROI Focus:</strong> Prioritized use cases with clear business value</li>
                          <li><strong>Faster Time-to-Value:</strong> Seamless transition from strategy to execution</li>
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">How It Accelerates IP Creation & Revenue Streams</h3>
                        <p className="text-base text-gray-700 leading-relaxed mb-4">
                          Through our intensive 4-6 week engagement, we identify proprietary AI opportunities unique to your business that can become competitive differentiators. We help you:
                        </p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed">
                          <li>Discover AI applications that create new product/service offerings</li>
                          <li>Identify automation opportunities that reduce costs and improve margins</li>
                          <li>Build internal AI capabilities that become organizational assets</li>
                          <li>Create data-driven decision frameworks that compound value over time</li>
                          <li>Establish governance structures that enable rapid, compliant innovation</li>
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Engagement Model</h3>
                        <p className="text-base text-gray-700 leading-relaxed mb-3">
                          <strong>Duration:</strong> 4-6 weeks intensive deep-dive
                        </p>
                        <p className="text-base text-gray-700 leading-relaxed mb-2"><strong>Deliverables:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed">
                          <li>Current state assessment (IT landscape, data maturity, organizational readiness)</li>
                          <li>Prioritized use case portfolio with ROI projections</li>
                          <li>Technical architecture recommendations</li>
                          <li>Phased implementation roadmap</li>
                          <li>Resource requirements and risk mitigation strategies</li>
                        </ul>
                      </div>

                      {/* CTA Button */}
                      <div className="mt-12 pt-8 border-t border-gray-300">
                        <a
                          href="https://wa.me/919029019991?text=Hello%20Kritrim.ai%2C%20I%27m%20interested%20in%20your%20AI%20Strategy%20%26%20Consulting%20services.%20I%27d%20like%20to%20get%20a%20free%20AI%20assessment%20for%20my%20business."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-green-600 text-white font-bold tracking-wide hover:bg-green-700 transition-colors rounded-lg w-full sm:w-auto"
                        >
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                          </svg>
                          <span>Get Your Free AI Assessment</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {expandedCard === 2 && (
                    <div className="space-y-8">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Purpose of the Accelerator</h3>
                        <p className="text-base text-gray-700 leading-relaxed">
                          Kritrim's Sovereign AI solutions provide robust security, complete data sovereignty, and regulatory compliance while our LCNC accelerators dramatically reduce development time for AI-powered applications. We deploy enterprise-grade AI entirely within your infrastructure, ensuring sensitive data never leaves your control.
                        </p>
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Business Problem It Solves</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed">
                          <li><strong>Data Privacy Concerns:</strong> Stringent regulations (GDPR, CCPA, HIPAA) limiting cloud AI adoption</li>
                          <li><strong>Security Requirements:</strong> Need for on-premise or private cloud AI deployment</li>
                          <li><strong>Development Speed:</strong> Long timelines for building AI features from scratch</li>
                          <li><strong>Technical Complexity:</strong> Shortage of AI expertise for custom development</li>
                          <li><strong>Compliance Risk:</strong> Potential violations from using third-party AI services with sensitive data</li>
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Possible Benefits</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed">
                          <li><strong>Complete Data Control:</strong> AI models run entirely within your infrastructure</li>
                          <li><strong>Regulatory Compliance:</strong> Full adherence to GDPR, CCPA, HIPAA, and regional laws</li>
                          <li><strong>Faster Development:</strong> Pre-built AI components reduce time-to-market by 60-70%</li>
                          <li><strong>Cost Efficiency:</strong> Reusable accelerators lower development costs significantly</li>
                          <li><strong>Transparency:</strong> Open-source based solutions that are fully auditable</li>
                          <li><strong>Customization:</strong> Fine-tuned models optimized for your specific domain</li>
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">How It Accelerates IP Creation & Revenue Streams</h3>
                        <p className="text-base text-gray-700 leading-relaxed mb-3"><strong>Sovereign AI Component:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed mb-4">
                          <li>Build proprietary AI models trained on your confidential data without privacy concerns</li>
                          <li>Create competitive moats through domain-specific AI that competitors cannot replicate</li>
                          <li>Enable new service offerings for privacy-conscious markets (government, healthcare, finance)</li>
                          <li>Develop internal AI platforms that become strategic organizational assets</li>
                        </ul>
                        <p className="text-base text-gray-700 leading-relaxed mb-3"><strong>LCNC Accelerators Component:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed">
                          <li>Rapid prototyping of AI-powered MVPs for new revenue streams</li>
                          <li>Quick integration of intelligent features (sentiment analysis, predictive modeling, NLP) into existing products</li>
                          <li>Empower citizen developers to build AI applications, multiplying innovation capacity</li>
                          <li>Reduce dependency on scarce AI talent, lowering operational costs</li>
                          <li>Create reusable AI components that compound value across multiple projects</li>
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Key Capabilities</h3>
                        <p className="text-base text-gray-700 leading-relaxed mb-2"><strong>Sovereign AI:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed mb-4">
                          <li>Secure document intelligence and extraction</li>
                          <li>Private internal chatbots and knowledge management</li>
                          <li>Compliant agentic workflows</li>
                          <li>Automated decision support systems</li>
                        </ul>
                        <p className="text-base text-gray-700 leading-relaxed mb-2"><strong>LCNC Accelerators:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed">
                          <li>Pre-built AI components for Pega, OutSystems, Mendix, Camunda</li>
                          <li>Sentiment analysis, anomaly detection, recommendation engines</li>
                          <li>Natural language understanding and intelligent document processing</li>
                          <li>Professional model fine-tuning services</li>
                        </ul>
                      </div>

                      {/* CTA Button */}
                      <div className="mt-12 pt-8 border-t border-gray-300">
                        <a
                          href="https://wa.me/919029019991?text=Hello%20Kritrim.ai%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20Sovereign%20AI%20%26%20LCNC%20Accelerators.%20I%27m%20interested%20in%20getting%20a%20free%20AI%20assessment%20for%20my%20organization."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-green-600 text-white font-bold tracking-wide hover:bg-green-700 transition-colors rounded-lg w-full sm:w-auto"
                        >
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                          </svg>
                          <span>Get Your Free AI Assessment</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {expandedCard === 3 && (
                    <div className="space-y-8">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Purpose of the Accelerator</h3>
                        <p className="text-base text-gray-700 leading-relaxed">
                          Kritrim transforms manufacturing quality control by integrating cutting-edge computer vision and deep learning directly into production lines. Our intelligent platform automates defect detection in real-time with exceptional accuracy, seamlessly integrating with existing Manufacturing Execution Systems (MES).
                        </p>
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Business Problem It Solves</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed">
                          <li><strong>Manual Inspection Bottlenecks:</strong> Slow, labor-intensive quality control processes</li>
                          <li><strong>Inconsistent Quality:</strong> Human error and fatigue leading to missed defects</li>
                          <li><strong>High Scrap Rates:</strong> Late detection of defects causing material waste</li>
                          <li><strong>Warranty Claims:</strong> Defective products reaching customers</li>
                          <li><strong>Production Downtime:</strong> Delays from manual inspection processes</li>
                          <li><strong>Limited Traceability:</strong> Difficulty tracking defect patterns and root causes</li>
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Possible Benefits</h3>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed">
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
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">How It Accelerates IP Creation & Revenue Streams</h3>
                        <p className="text-base text-gray-700 leading-relaxed mb-3"><strong>Internal IP Development:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed mb-4">
                          <li>Build proprietary defect detection models trained on your unique products</li>
                          <li>Create competitive advantage through superior quality control capabilities</li>
                          <li>Develop domain expertise in vision AI that becomes organizational knowledge</li>
                          <li>Generate valuable datasets that improve models over time (data moat)</li>
                        </ul>
                        <p className="text-base text-gray-700 leading-relaxed mb-3"><strong>New Revenue Opportunities:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-2 leading-relaxed">
                          <li><strong>Quality-as-a-Service:</strong> Offer premium quality tiers with vision-verified products</li>
                          <li><strong>Reduced Costs = Better Margins:</strong> Lower scrap and rework costs directly improve profitability</li>
                          <li><strong>Faster Time-to-Market:</strong> Accelerated inspection enables higher production throughput</li>
                          <li><strong>New Market Entry:</strong> Meet stringent quality requirements for premium markets</li>
                          <li><strong>Licensing Potential:</strong> Proprietary inspection models can be licensed to partners/suppliers</li>
                          <li><strong>Consulting Revenue:</strong> Internal expertise can become external consulting services</li>
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Technical Capabilities</h3>
                        <p className="text-base text-gray-700 leading-relaxed mb-2"><strong>Defect Detection Range:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed mb-4">
                          <li>Microscopic cracks and surface imperfections</li>
                          <li>Incorrect assembly sequences</li>
                          <li>Packaging errors and label defects</li>
                          <li>Dimensional variations</li>
                          <li>Color and texture anomalies</li>
                        </ul>
                        <p className="text-base text-gray-700 leading-relaxed mb-2"><strong>Integration:</strong></p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1 leading-relaxed">
                          <li>Seamless MES integration</li>
                          <li>Real-time production line deployment</li>
                          <li>Intuitive dashboard for immediate action</li>
                          <li>Comprehensive quality analytics and reporting</li>
                        </ul>
                      </div>

                      {/* CTA Button */}
                      <div className="mt-12 pt-8 border-t border-gray-300">
                        <a
                          href="https://wa.me/919029019991?text=Hello%20Kritrim.ai%2C%20I%20want%20to%20discuss%20AI-Powered%20Visual%20Inspection%20for%20my%20manufacturing%20operations.%20I%27d%20like%20to%20get%20a%20free%20AI%20assessment."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-green-600 text-white font-bold tracking-wide hover:bg-green-700 transition-colors rounded-lg w-full sm:w-auto"
                        >
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                          </svg>
                          <span>Get Your Free AI Assessment</span>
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
