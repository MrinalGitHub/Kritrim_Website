import { useState, useEffect } from "react";
import { Cookie, X } from "lucide-react";

const CONSENT_KEY = "kritrim-cookie-consent";

type ConsentStatus = "accepted" | "declined" | null;

/**
 * GDPR-compliant cookie consent banner.
 *
 * Renders a fixed bottom bar on first visit. Once the user accepts or
 * declines, the choice is persisted in localStorage and the banner
 * never reappears (until storage is cleared).
 *
 * Placed once in App.tsx so it covers every route automatically.
 */
export default function CookieConsent() {
  const [status, setStatus] = useState<ConsentStatus | "loading">("loading");

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY) as ConsentStatus;
    setStatus(stored);
  }, []);

  const handleAccept = () => {
    localStorage.setItem(CONSENT_KEY, "accepted");
    setStatus("accepted");
  };

  const handleDecline = () => {
    localStorage.setItem(CONSENT_KEY, "declined");
    setStatus("declined");
  };

  // Don't render anything while checking localStorage or after a choice is made
  if (status === "loading" || status === "accepted" || status === "declined") {
    return null;
  }

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 animate-in slide-in-from-bottom duration-500">
      {/* Backdrop blur strip */}
      <div className="bg-white/95 backdrop-blur-sm border-t border-gray-200 shadow-[0_-4px_24px_rgba(0,0,0,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Icon + Text */}
            <div className="flex items-start gap-3 flex-1 min-w-0">
              <div className="shrink-0 mt-0.5">
                <Cookie className="w-5 h-5 text-gray-500" />
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                We use cookies and similar technologies to enhance your browsing
                experience, analyse site traffic, and personalise content. By
                clicking <strong className="text-gray-900">"Accept"</strong>, you
                consent to our use of cookies.{" "}
                <a
                  href="/about"
                  className="underline underline-offset-2 text-gray-900 hover:text-gray-700 transition-colors"
                >
                  Learn more
                </a>
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
              <button
                onClick={handleDecline}
                className="flex-1 sm:flex-initial px-4 py-2 text-sm font-medium text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 active:bg-gray-100 transition-colors"
              >
                Decline
              </button>
              <button
                onClick={handleAccept}
                className="flex-1 sm:flex-initial px-5 py-2 text-sm font-bold text-white bg-gray-900 rounded-md hover:bg-gray-800 active:bg-gray-700 transition-colors"
              >
                Accept
              </button>
              <button
                onClick={handleDecline}
                aria-label="Close cookie banner"
                className="p-1.5 text-gray-400 hover:text-gray-600 transition-colors sm:hidden"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
