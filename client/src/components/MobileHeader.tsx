import { useState } from "react";
import { Link } from "wouter";
import { Menu, X, ArrowLeft } from "lucide-react";
import { LOGO_URL } from "@/lib/logo";

interface NavItem {
  label: string;
  href: string;
  active?: boolean;
  onClick?: () => void;
  isBack?: boolean;
}

interface MobileHeaderProps {
  navItems: NavItem[];
}

export default function MobileHeader({ navItems }: MobileHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-gray-50 border-b border-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-3 sm:py-6 lg:py-8">
        {/* Mobile: single row with logo + hamburger */}
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 sm:gap-3">
            <img
              src={LOGO_URL}
              alt="Kritrim-ai"
              className="h-10 w-10 sm:h-14 sm:w-14 object-contain"
            />
            <span className="text-sm sm:text-lg font-bold tracking-wide text-gray-900">
              Kritrim-ai
            </span>
          </Link>

          {/* Desktop nav: visible on sm+ */}
          <nav className="hidden sm:flex gap-6 lg:gap-10 items-center">
            {navItems.map((item) =>
              item.onClick ? (
                <button
                  key={item.label}
                  onClick={item.onClick}
                  className={`text-xs font-bold tracking-widest text-gray-900 hover:text-gray-600 ${
                    item.active ? "border-b-2 border-gray-900 pb-1" : ""
                  }`}
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-2 text-xs font-bold tracking-widest text-gray-900 hover:text-gray-600 ${
                    item.active
                      ? "underline underline-offset-4"
                      : ""
                  }`}
                >
                  {item.isBack && <ArrowLeft className="w-4 h-4" />}
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Mobile hamburger: visible below sm */}
          <button
            className="sm:hidden p-2 -mr-2 text-gray-900 hover:bg-gray-200 rounded-md transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile dropdown menu */}
        {menuOpen && (
          <nav className="sm:hidden mt-3 pt-3 border-t border-gray-200 flex flex-col gap-1">
            {navItems.map((item) =>
              item.onClick ? (
                <button
                  key={item.label}
                  onClick={() => {
                    item.onClick!();
                    setMenuOpen(false);
                  }}
                  className={`text-left px-3 py-2.5 text-sm font-bold tracking-wide text-gray-900 hover:bg-gray-100 rounded-md transition-colors ${
                    item.active ? "bg-gray-100" : ""
                  }`}
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2.5 text-sm font-bold tracking-wide text-gray-900 hover:bg-gray-100 rounded-md transition-colors ${
                    item.active ? "bg-gray-100" : ""
                  }`}
                >
                  {item.isBack && <ArrowLeft className="w-4 h-4" />}
                  {item.label}
                </Link>
              )
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
