/**
 * ClientLogoRibbon - Infinite scrolling marquee of client logos
 * Placed above the "Let's Explore Together" section on the Home page
 * Height: ~0.75 inch (~54px content area)
 */

const clients = [
  {
    name: "Neuro Alert",
    shortText: "LLM Clinical Decision Support",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/neuro-alert-transparent_83901ee1.png",
  },
  {
    name: "Alcon",
    shortText: "Enterprise Data Architecture",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/alcon-transparent_e3e69dd7.png",
  },
  {
    name: "Relanto.io",
    shortText: "Agentic AI for BPOs",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/relanto-transparent_b6e2b427.png",
  },
  {
    name: "Locuz-SHI",
    shortText: "RFI & RFP Automation",
    logo: "https://d2xsxph8kpxj0f.cloudfront.net/310419663029485756/WevfgoFdJDGfdrXi6YDFPz/locuz-shi-transparent_ab87c980.png",
  },
];

export default function ClientLogoRibbon() {
  // Duplicate the list 4x for seamless infinite scroll
  const repeatedClients = [...clients, ...clients, ...clients, ...clients];

  return (
    <section className="bg-gray-50 border-y border-gray-200 overflow-hidden">
      {/* Section label */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-5">
        <span className="text-[10px] sm:text-xs font-bold tracking-widest text-gray-400 uppercase">
          Trusted by Industry Leaders
        </span>
      </div>

      {/* Scrolling ribbon */}
      <div className="relative py-3 sm:py-4">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none" />

        {/* Marquee track */}
        <div className="flex animate-marquee hover:[animation-play-state:paused]">
          {repeatedClients.map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              className="flex items-center gap-3 sm:gap-4 px-6 sm:px-10 shrink-0"
            >
              <img
                src={client.logo}
                alt={`${client.name} logo`}
                className="h-8 sm:h-10 w-8 sm:w-10 object-contain rounded-md bg-white shadow-sm border border-gray-100"
              />
              <div className="flex flex-col">
                <span className="text-xs sm:text-sm font-bold text-gray-800 whitespace-nowrap">
                  {client.name}
                </span>
                <span className="text-[10px] sm:text-xs text-gray-500 whitespace-nowrap">
                  {client.shortText}
                </span>
              </div>
              {/* Separator dot */}
              <span className="ml-4 sm:ml-6 w-1 h-1 rounded-full bg-gray-300 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
