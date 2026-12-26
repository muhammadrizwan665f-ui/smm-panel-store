import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { useBranding } from "./useBranding";

export function BrandMark({ className = "" }: { className?: string }) {
  const { name } = useBranding();
  return (
    <Link to="/" className={`flex items-center gap-2.5 min-w-0 ${className}`}>
      <span
        aria-hidden="true"
        className="w-9 h-9 rounded-lg bg-[#0b1b33] flex items-center justify-center text-white font-extrabold text-base shrink-0"
      >
        N
      </span>
      <span className="font-extrabold tracking-tight text-[#0b1b33] whitespace-nowrap">{name}</span>
    </Link>
  );
}

/** Page sections. Policies live in the thin bar above, so every legal page is one click away. */
const MAIN_NAV = [
  { label: "Services", hash: "services" },
  { label: "How it works", hash: "how-it-works" },
  { label: "Payments", hash: "payments" },
  { label: "About", hash: "about" },
  { label: "FAQ", hash: "faq" },
] as const;

const POLICY_NAV = [
  { label: "Terms & Conditions", to: "/terms-and-conditions" },
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Refund Policy", to: "/refund-policy" },
  { label: "Return Policy", to: "/return-policy" },
  { label: "Delivery Policy", to: "/delivery-policy" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-border">
      <div className="bg-[#0b1b33] text-slate-300">
        <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between gap-4 text-xs">
          <nav
            aria-label="Policies"
            className="flex items-center gap-4 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {POLICY_NAV.map((l) => (
              <Link key={l.to} to={l.to} className="hover:text-white transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>
          <a
            href={`tel:${BUSINESS.phoneIntl}`}
            className="hidden md:inline-flex items-center gap-1.5 shrink-0 font-semibold text-white"
          >
            <Phone size={12} /> {BUSINESS.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-6">
        <BrandMark className="shrink-0" />

        <nav aria-label="Main" className="hidden lg:flex items-center gap-1 flex-1">
          {MAIN_NAV.map((l) => (
            <Link
              key={l.hash}
              to="/"
              hash={l.hash}
              className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:text-[#0b1b33] hover:bg-secondary transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/blog"
            className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:text-[#0b1b33] hover:bg-secondary transition-colors"
          >
            Blog
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            to="/login"
            className="rounded-lg px-4 py-2 text-sm font-bold text-[#0b1b33] hover:bg-secondary transition-colors"
          >
            Log in
          </Link>
          <Link
            to="/register"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white hover:bg-[#1e40af] transition-colors"
          >
            Create account
          </Link>
        </div>
      </div>
    </header>
  );
}
