import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { LOGO_URL } from "@/lib/logo";
import { trpc } from "@/lib/trpc";
import MobileHeader from "@/components/MobileHeader";
import FloatingActions from "@/components/FloatingActions";

function RecentPostsWidget() {
  const { data: articles, isLoading } = trpc.linkedinArticles.list.useQuery();

  if (isLoading) {
    return (
      <section className="bg-white border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
          <span className="text-xs font-bold tracking-widest text-gray-600 block mb-4 sm:mb-6">THOUGHT LEADERSHIP</span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight mb-10 sm:mb-16">Recent Posts by Mrinal</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-100 rounded-lg p-6">
                  <div className="bg-gray-200 h-4 rounded w-3/4 mb-3"></div>
                  <div className="bg-gray-200 h-3 rounded w-full mb-2"></div>
                  <div className="bg-gray-200 h-3 rounded w-2/3"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!articles || articles.length === 0) return null;

  return (
    <section className="bg-white border-b border-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 sm:mb-16 gap-4">
          <div>
            <span className="text-xs font-bold tracking-widest text-gray-600 block mb-4 sm:mb-6">THOUGHT LEADERSHIP</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight">Recent Posts by Mrinal</h2>
          </div>
          <a
            href="https://www.linkedin.com/in/mrinalprofile/recent-activity/all/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-gray-600 hover:text-gray-900 transition-colors"
          >
            VIEW ALL ON LINKEDIN
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {articles.map((article) => (
            <a
              key={article.id}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <article className="border border-gray-200 rounded-lg p-6 hover:border-gray-400 hover:shadow-md transition-all h-full flex flex-col">
                {/* LinkedIn icon + date header */}
                <div className="flex items-center gap-2 mb-4">
                  <svg className="w-5 h-5 text-[#0A66C2] shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  {article.publishedAt && (
                    <span className="text-xs text-gray-500">
                      {new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-snug group-hover:text-gray-600 transition-colors mb-3">
                  {article.title}
                </h3>

                {/* Description / brief */}
                {article.description && (
                  <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1 line-clamp-3">
                    {article.description}
                  </p>
                )}

                {/* Read on LinkedIn link */}
                <div className="flex items-center gap-1 text-xs font-bold text-[#0A66C2] group-hover:gap-2 transition-all mt-auto pt-3 border-t border-gray-100">
                  READ ON LINKEDIN
                  <ExternalLink className="w-3 h-3" />
                </div>
              </article>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function About() {
  // Set OG meta tags for social sharing
  useEffect(() => {
    document.title = "About Kritrim-ai | AI Transformation Partner";

    const metaTags: Record<string, string> = {
      "og:title": "About Kritrim-ai | AI Transformation Partner",
      "og:description": "Helping MSMEs, Research Labs & Startups adopt AI affordably. Learn about our mission, team, and approach to AI transformation.",
      "og:image": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/og-about_893ce5ec.png",
      "og:image:width": "1200",
      "og:image:height": "630",
      "og:type": "website",
      "og:site_name": "Kritrim-ai",
      "twitter:card": "summary_large_image",
      "twitter:title": "About Kritrim-ai | AI Transformation Partner",
      "twitter:description": "Helping MSMEs, Research Labs & Startups adopt AI affordably.",
      "twitter:image": "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/og-about_893ce5ec.png",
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

    // Inject page-specific JSON-LD (AboutPage schema)
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "About Kritrim-ai",
      "description": "Kritrim-ai stands at the intersection of strategic AI consulting and hands-on implementation, delivering innovative, enterprise-grade solutions that drive meaningful business transformation.",
      "url": "https://kritrim-ai.com/about",
      "mainEntity": {
        "@type": "Organization",
        "name": "Kritrim-ai",
        "description": "AI transformation partner helping MSMEs, Research Labs & Startups adopt AI affordably through pilots and proofs-of-concept.",
        "foundingDate": "2024",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Kalinga Block, RV Avaneendra",
          "addressLocality": "Hyderabad",
          "addressRegion": "Telangana",
          "postalCode": "500049",
          "addressCountry": "IN"
        },
        "knowsAbout": [
          "AI Strategy & Consulting",
          "Sovereign AI & LCNC Accelerators",
          "AI-Powered Visual Inspection",
          "Agentic Process Automation",
          "ClawBot Strategy & Development"
        ],
        "slogan": "Rationalising AI for the Enterprise"
      }
    };

    let scriptEl = document.querySelector('script[data-jsonld="about"]') as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.type = "application/ld+json";
      scriptEl.setAttribute("data-jsonld", "about");
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(jsonLd);

    return () => {
      scriptEl?.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* HEADER */}
      <MobileHeader
        navItems={[
          { label: "ABOUT US", href: "/about", active: true },
          { label: "RESOURCES", href: "/resources" },
          { label: "HOME", href: "/", isBack: true },
        ]}
      />

      {/* HERO SECTION */}
      <section className="bg-gray-50 border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-24">
          <div className="max-w-4xl">
            <span className="text-xs font-bold tracking-widest text-gray-600 block mb-4 sm:mb-6">
              ABOUT KRITRIM-AI
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight mb-8 sm:mb-12 text-gray-900 tracking-tight">
              Rationalising AI for the Enterprise
            </h1>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-2xl">
              Kritrim-ai stands at the intersection of strategic AI consulting and hands-on implementation, delivering innovative, enterprise-grade solutions across five pillars — from AI strategy and sovereign deployment to visual inspection, agentic automation, and autonomous ClawBots — that drive meaningful business transformation across industries.
            </p>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="bg-white border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <span className="text-xs font-bold tracking-widest text-gray-600 block mb-4 sm:mb-6">
                OUR STORY
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight mb-6">
                Born from a Simple Belief
              </h2>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
                Every enterprise deserves access to world-class AI capabilities, regardless of size or budget. Too many organisations waste experimentation currency on AI initiatives that never reach production. Kritrim was founded to change that equation.
              </p>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                We work as strategic partners with our clients, co-creating powerful AI solutions that are precisely tailored to address their unique business challenges and opportunities. Our approach is rooted in pragmatism: we focus on pilots and proofs-of-concept that deliver measurable value, not theoretical frameworks that gather dust.
              </p>
            </div>
            <div>
              <span className="text-xs font-bold tracking-widest text-gray-600 block mb-4 sm:mb-6">
                OUR APPROACH
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight mb-6">
                The KRI Framework
              </h2>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
                Our proprietary KRI (Kritrim Rationalisation Index) framework quantifies the true cost and value of AI experimentation. Based on 100+ MSME transformations, we've established that the average MVP savings through our approach is <strong>$9,402.52</strong> per engagement.
              </p>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                This isn't just about cost savings. It's about ensuring every rupee of your AI investment generates maximum productive output. We rationalise your AI effort for the best productive use of experimentation currency, turning pilots into production systems and PoCs into competitive advantages.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO - 5 Pillars */}
      <section className="bg-gray-50 border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
          <span className="text-xs font-bold tracking-widest text-gray-600 block mb-4 sm:mb-6">
            WHAT WE DO
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight mb-10 sm:mb-16">
            Five Pillars of Enterprise AI
          </h2>

          {/* Top row: 3 pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-0">
            {/* Pillar 1 */}
            <div className="bg-yellow-100 p-6 sm:p-8 lg:p-10 border-b sm:border-r border-gray-300">
              <span className="text-xs font-bold tracking-widest text-gray-600 block mb-3">01</span>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">AI Strategy & Consulting</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                A thoughtful companion on your journey from exploring AI possibilities to a clear, confident action plan. Through an intensive 4-6 week deep-dive, we assess your current state, identify high-impact use cases, and deliver a phased strategic implementation roadmap.
              </p>
            </div>
            {/* Pillar 2 */}
            <div className="bg-blue-200 p-6 sm:p-8 lg:p-10 border-b sm:border-r border-gray-300">
              <span className="text-xs font-bold tracking-widest text-gray-600 block mb-3">02</span>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Sovereign AI & LCNC Accelerators</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Build AI capabilities that remain firmly within your control — with data sovereignty, compliance, and team independence. Pre-built, production-ready AI components for leading LCNC platforms including Pega, OutSystems, Mendix, and Camunda.
              </p>
            </div>
            {/* Pillar 3 */}
            <div className="bg-red-200 p-6 sm:p-8 lg:p-10 border-b border-gray-300">
              <span className="text-xs font-bold tracking-widest text-gray-600 block mb-3">03</span>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">AI-Powered Visual Inspection</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Give your quality team a tireless assistant that catches the subtle defects even experienced eyes might miss. Computer vision and deep learning integrated directly into production lines with real-time accuracy.
              </p>
            </div>
          </div>

          {/* Bottom row: 2 pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
            {/* Pillar 4 */}
            <div className="bg-emerald-100 p-6 sm:p-8 lg:p-10 sm:border-r border-gray-300 border-b sm:border-b-0">
              <span className="text-xs font-bold tracking-widest text-gray-600 block mb-3">04</span>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Agentic Process Automation</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Digital colleagues that handle the repetitive work reliably, so your talented team can focus on what truly matters. From document processing to cross-system reconciliation, intelligent AI agents drive operational efficiency at scale.
              </p>
            </div>
            {/* Pillar 5 */}
            <div className="bg-purple-100 p-6 sm:p-8 lg:p-10">
              <span className="text-xs font-bold tracking-widest text-gray-600 block mb-3">05</span>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">AI ClawBot Strategy & Development</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Your first autonomous AI team member — a digital employee that works alongside your people, 24/7. ClawBots are purpose-built AI agents designed to handle entire workflows end-to-end: from data gathering and analysis to decision support and execution. Think of them as tireless, always-on colleagues who learn your processes and improve over time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="bg-white border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
          <span className="text-xs font-bold tracking-widest text-gray-600 block mb-4 sm:mb-6">
            LEADERSHIP
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight mb-10 sm:mb-16">
            The Team Behind Kritrim
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Mrinal Chakraborty */}
            <div className="bg-gray-50 p-6 sm:p-8 lg:p-10 rounded-lg">
              <div className="mb-6">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/MrinalPic_63e11baf.jpeg"
                  alt="Mrinal Chakraborty"
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover mb-4 border-2 border-gray-200"
                />
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">Mrinal Chakraborty</h3>
                <p className="text-sm font-bold tracking-widest text-gray-600">FOUNDER & HEAD OF AI PRACTICE</p>
              </div>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                A seasoned AI strategist and practitioner with deep expertise in enterprise AI transformation. Mrinal brings a unique combination of strategic vision and hands-on technical leadership, having guided numerous organisations through their AI adoption journey.
              </p>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6">
                His approach centres on pragmatic, value-driven AI implementation that delivers measurable business outcomes. Under his leadership, Kritrim has established the KRI framework and delivered 50+ successful MSME transformations.
              </p>

              {/* LinkedIn & Thought Leadership */}
              <div className="border-t border-gray-200 pt-5 mt-2">
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Follow Mrinal's thought leadership on AI strategy, sovereign AI, and MSME transformation — from real-world insights to actionable frameworks.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://www.linkedin.com/in/mrinalprofile/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#0A66C2] text-white text-xs font-bold tracking-wide rounded-lg hover:bg-[#004182] transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                    Follow on LinkedIn
                  </a>
                  <a
                    href="/resources"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-xs font-bold tracking-wide rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    Explore Resources
                  </a>
                </div>
              </div>
            </div>

            {/* Company Values */}
            <div className="bg-gray-900 text-white p-6 sm:p-8 lg:p-10 rounded-lg">
              <h3 className="text-xl sm:text-2xl font-bold mb-6">Our Principles</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold tracking-widest text-gray-400 mb-2">VALUE-FIRST</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Every engagement starts with a clear understanding of the business value we aim to deliver. No vanity projects, no technology for technology's sake.
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-bold tracking-widest text-gray-400 mb-2">SOVEREIGNTY & TRUST</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Your data stays under your control. We build solutions that respect data sovereignty, regulatory compliance, and organisational governance.
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-bold tracking-widest text-gray-400 mb-2">CO-CREATION</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    We don't build for you; we build with you. Our collaborative approach ensures knowledge transfer and long-term organisational capability.
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-bold tracking-widest text-gray-400 mb-2">RAPID EXPERIMENTATION</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Fail fast, learn faster. Our accelerators and frameworks compress the experimentation cycle, turning months into weeks.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES WE SERVE */}
      <section className="bg-gray-50 border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
          <span className="text-xs font-bold tracking-widest text-gray-600 block mb-4 sm:mb-6">
            INDUSTRIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight mb-10 sm:mb-16">
            Sectors We Transform
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { name: "BFSI", desc: "Claims, compliance, KYC automation" },
              { name: "Healthcare", desc: "Patient intake, billing, regulatory" },
              { name: "Manufacturing", desc: "Quality control, supply chain" },
              { name: "Retail", desc: "Fulfillment, returns, inventory" },
              { name: "Government", desc: "Sovereign AI, secure workflows" },
              { name: "Financial Services", desc: "Risk assessment, fraud detection" },
              { name: "Logistics", desc: "Route optimization, tracking" },
              { name: "Energy", desc: "Predictive maintenance, monitoring" },
            ].map((industry) => (
              <div key={industry.name} className="bg-white p-4 sm:p-6 border border-gray-300 rounded-lg">
                <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-2">{industry.name}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{industry.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RECENT POSTS - LinkedIn Articles Widget */}
      <RecentPostsWidget />

      {/* CTA SECTION */}
      <section className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-6">
                Ready to Rationalise Your AI Investment?
              </h2>
              <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                Start with a free consultation. We'll assess your current state, identify high-impact opportunities, and show you exactly how Kritrim can accelerate your AI journey.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/" className="inline-flex items-center justify-center px-5 sm:px-8 py-3 sm:py-4 bg-white text-gray-900 text-sm sm:text-base font-bold tracking-wide hover:bg-gray-100 transition-colors rounded-lg text-center">
                Get Started
              </Link>
              <a
                href="https://wa.me/916281145889?text=Hello%20Kritrim-ai%2C%20I%20would%20like%20to%20discuss%20AI%20solutions%20for%20my%20business."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 py-3 sm:py-4 bg-green-600 text-white text-sm sm:text-base font-bold tracking-wide hover:bg-green-700 transition-colors rounded-lg"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-sm font-bold tracking-wide text-white mb-2">Kritrim-ai</h3>
              <p className="text-xs text-gray-500">Kalinga Block, RV Avaneendra, Hyderabad</p>
              <p className="text-xs text-gray-500">Telangana, India 500049</p>
              <div className="flex items-center gap-4 mt-3">
                <a
                  href="tel:+916281145889"
                  className="text-xs text-gray-400 hover:text-white transition-colors"
                >
                  +91 628 114 5889
                </a>
                <a
                  href="https://wa.me/916281145889?text=Hello%20Kritrim-ai%2C%20I%20would%20like%20to%20discuss%20AI%20solutions%20for%20my%20business."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-green-400 hover:text-green-300 transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>
            <p className="text-xs text-gray-500">© Copyrights 2026 Kritrim-ai. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp + Back to Top */}
      <FloatingActions whatsappMessage="Hello Kritrim-ai, I visited your About page and would like to discuss AI solutions for my business." />
    </div>
  );
}
