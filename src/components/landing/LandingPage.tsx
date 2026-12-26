import React from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Banknote,
  Check,
  FileText,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { PublicLayout } from "@/components/site/PublicLayout";
import { useBranding } from "@/components/site/useBranding";
import { LoginForm } from "@/components/auth/LoginForm";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { BUSINESS, MAPS_URL } from "@/lib/business";

const SERVICES = [
  {
    platform: "Instagram",
    offers: ["Followers", "Likes", "Reels & video views", "Comments"],
    text: "For profiles, posts and reels.",
  },
  {
    platform: "Facebook",
    offers: ["Page likes", "Followers", "Post engagement", "Video views"],
    text: "For pages, posts and videos.",
  },
  {
    platform: "YouTube",
    offers: ["Views", "Likes", "Subscribers"],
    text: "For channels and individual videos.",
  },
  {
    platform: "Telegram",
    offers: ["Channel members", "Post views", "Reactions"],
    text: "For channels and groups.",
  },
] as const;

const FACTS = [
  { title: "Digital only", text: "Ordered and delivered online. Nothing is shipped." },
  { title: `Prices in ${BUSINESS.currency}`, text: "Every price is shown in rupees before you order." },
  { title: "Automatic refunds", text: "Undelivered orders return to your wallet." },
  { title: "Daily support", text: `Call or WhatsApp, ${BUSINESS.supportHours}.` },
] as const;

const STEPS = [
  { title: "Create your account", text: "Sign up with your mobile number or email in under a minute." },
  { title: "Add funds", text: `Top up your wallet in ${BUSINESS.currency} with an available payment method.` },
  { title: "Place an order", text: "Pick a service, paste your public link, choose a quantity and confirm." },
  { title: "Track delivery", text: "Follow each order from your dashboard until it shows Completed." },
] as const;

const POLICY_CARDS = [
  { icon: FileText, title: "Terms & Conditions", text: "The rules for using our website, placing orders and paying.", to: "/terms-and-conditions" },
  { icon: ShieldCheck, title: "Privacy Policy", text: "What information we collect and how we protect it.", to: "/privacy-policy" },
  { icon: RefreshCw, title: "Refund Policy", text: "When and how your money is returned.", to: "/refund-policy" },
  { icon: RotateCcw, title: "Return Policy", text: "How cancellations and order problems are handled.", to: "/return-policy" },
  { icon: Package, title: "Digital Delivery / Service Policy", text: "How and when our digital services are delivered.", to: "/delivery-policy" },
  { icon: Phone, title: "Contact & Business Address", text: "Our office address, phone, WhatsApp and support hours.", to: "/contact" },
] as const;

function faqList(name: string) {
  return [
    {
      q: `What does ${name} sell?`,
      a: `${name} sells digital social media marketing services such as followers, likes, views and engagement for Instagram, Facebook, YouTube, Telegram and other platforms. We do not sell or ship physical products.`,
    },
    {
      q: "How do I place an order?",
      a: "Create an account, add funds to your wallet, choose a service, enter your public link and quantity, and confirm. The order starts automatically and you can follow it under Orders in your dashboard.",
    },
    {
      q: "How long does an order take to start?",
      a: "Most orders start within minutes and some take up to 24 hours. Every service page shows its estimated speed. Details are in our Digital Delivery / Service Policy.",
    },
    {
      q: "Do you need my password?",
      a: "No. We never ask for your social media password. We only need the public link or username of the profile or post you want to promote.",
    },
    {
      q: "Which payment methods do you accept?",
      a: "You can add funds online through PayFast, or by bank / mobile-wallet transfer which our team verifies manually. All prices are in PKR and we never store your card details.",
    },
    {
      q: "What if my order is not delivered?",
      a: "Failed, cancelled and partially completed orders are refunded to your wallet automatically for the undelivered part. If something still looks wrong, contact us with your order ID — see our Refund Policy.",
    },
    {
      q: "Are you affiliated with Instagram, Facebook, YouTube or Telegram?",
      a: "No. We are an independent business and are not affiliated with, endorsed by or sponsored by any social media platform.",
    },
    {
      q: "Where are you located and how can I contact you?",
      a: `Our business office is at ${BUSINESS.addressOneLine}. You can call or WhatsApp us on ${BUSINESS.phoneDisplay} between ${BUSINESS.supportHours}.`,
    },
  ];
}

/** Login / Create Account tabs, shown directly on the homepage. */
function AuthCard({ initialTab }: { initialTab: "login" | "register" }) {
  const [tab, setTab] = React.useState<"login" | "register">(initialTab);

  return (
    <div
      id="auth"
      className="bg-white text-foreground rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/30 scroll-mt-28"
    >
      <h2 className="text-2xl font-extrabold tracking-tight text-foreground">
        {tab === "login" ? "Welcome back" : "Create your account"}
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {tab === "login"
          ? "Log in to manage your orders and funds."
          : "Sign up in under a minute and start ordering."}
      </p>

      <div
        role="tablist"
        className="mt-5 mb-5 grid grid-cols-2 gap-1 rounded-xl bg-secondary p-1 text-sm font-bold"
      >
        {(["login", "register"] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`rounded-lg py-2.5 transition-colors ${
              tab === t ? "bg-white text-foreground shadow-sm" : "text-muted-foreground"
            }`}
          >
            {t === "login" ? "Log In" : "Create Account"}
          </button>
        ))}
      </div>

      {tab === "login" ? <LoginForm embedded /> : <RegisterForm embedded />}

      <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <ShieldCheck size={13} className="text-primary" /> Secure, encrypted login
      </p>
    </div>
  );
}

const SECTION = "max-w-7xl mx-auto px-4";
const H2 = "text-3xl md:text-4xl font-extrabold tracking-tight text-[#0b1b33]";

/**
 * The full public page. `/`, `/login` and `/register` all render this, so a
 * visitor always lands on the complete business page (services, policies,
 * address, FAQ, footer) with the sign-in card already open on the right tab.
 */
export function LandingPage({ initialTab = "login" }: { initialTab?: "login" | "register" }) {
  const { name, whatsappUrl } = useBranding();

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative bg-[#0b1b33] text-white overflow-hidden">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className={`${SECTION} relative grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16 py-14 md:py-20 items-center`}>
          <div>
            <p className="text-sm font-semibold text-blue-200">
              Social media marketing, Lahore, Pakistan
            </p>
            <h1 className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.05] max-w-2xl">
              Grow your Instagram, Facebook, YouTube and Telegram.
            </h1>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-xl">
              {name} sells social media marketing services online. Add funds in{" "}
              {BUSINESS.currency}, place an order, and follow it from your dashboard until it is
              delivered.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#auth"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-[#0b1b33] hover:bg-blue-50 transition-colors"
              >
                Create free account <ArrowRight size={16} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center rounded-lg border border-white/30 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/10 transition-colors"
              >
                See services
              </a>
            </div>
            <ul className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-3 max-w-xl text-sm text-slate-200">
              {[
                "We never ask for your password",
                "Orders start automatically",
                "Refunds go to your wallet",
                `Pay in ${BUSINESS.currency} by PayFast or transfer`,
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <Check size={16} className="mt-0.5 shrink-0 text-blue-300" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <AuthCard initialTab={initialTab} />
        </div>
      </section>

      {/* Facts bar */}
      <section className="bg-white border-b border-border">
        <dl className={`${SECTION} grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-border`}>
          {FACTS.map((f) => (
            <div key={f.title} className="py-6 lg:px-6 first:lg:pl-0 last:lg:pr-0">
              <dt className="font-bold text-[#0b1b33]">{f.title}</dt>
              <dd className="mt-1 text-sm text-muted-foreground leading-relaxed">{f.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Services */}
      <section id="services" className={`${SECTION} pt-20 scroll-mt-28`}>
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10">
          <div>
            <h2 className={H2}>Services by platform</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed max-w-md">
              Choose the platform you want to grow. The full list with live prices, speed and refill
              rules is inside your dashboard.
            </p>
          </div>
          <div className="bg-white rounded-xl border border-border divide-y divide-border">
            {SERVICES.map((s) => (
              <div key={s.platform} className="p-5 sm:p-6 grid sm:grid-cols-[9rem_1fr] gap-2 sm:gap-6">
                <h3 className="font-extrabold text-lg text-[#0b1b33]">{s.platform}</h3>
                <div>
                  <p className="text-sm text-muted-foreground">{s.text}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {s.offers.map((o) => (
                      <li
                        key={o}
                        className="rounded-md bg-accent px-2.5 py-1 text-xs font-semibold text-[#0b1b33]"
                      >
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-5 text-xs text-muted-foreground max-w-3xl">
          Availability, speed and prices can vary by category, so check the live details in your
          dashboard before ordering. {name} is not affiliated with or endorsed by any social media
          platform.
        </p>
      </section>

      {/* How it works */}
      <section id="how-it-works" className={`${SECTION} pt-20 scroll-mt-28`}>
        <h2 className={H2}>How it works</h2>
        <ol className="mt-10 grid md:grid-cols-4 gap-8 md:gap-0 md:divide-x divide-border">
          {STEPS.map((s, i) => (
            <li key={s.title} className="md:px-6 first:md:pl-0 last:md:pr-0">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0b1b33] text-sm font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 font-bold text-[#0b1b33]">{s.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Payments */}
      <section id="payments" className={`${SECTION} pt-20 scroll-mt-28`}>
        <div className="rounded-xl bg-white border border-border p-6 md:p-10 grid gap-8 md:grid-cols-[1fr_1.4fr] items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#0b1b33]">
              Payment methods
            </h2>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Add funds to your wallet in {BUSINESS.currency}. We never see or store your card
              details.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-border p-5">
              <Wallet size={22} className="text-primary" />
              <p className="mt-3 font-bold text-[#0b1b33]">PayFast</p>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                Pay online with supported cards, bank accounts and mobile wallets on PayFast's
                secure page.
              </p>
            </div>
            <div className="rounded-lg border border-border p-5">
              <Banknote size={22} className="text-primary" />
              <p className="mt-3 font-bold text-[#0b1b33]">Bank or mobile wallet transfer</p>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                Send the payment and submit the details. Our team verifies it, normally within a few
                hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className={`${SECTION} pt-20 scroll-mt-28`}>
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-16">
          <div>
            <h2 className={H2}>About {name}</h2>
            <div className="mt-5 space-y-4 text-muted-foreground leading-relaxed max-w-2xl">
              <p>
                {BUSINESS.name} is a digital marketing business based in Lahore, Pakistan. Through
                our website {BUSINESS.domain} we provide social media marketing services that are
                ordered and delivered entirely online.
              </p>
              <p>
                Customers create an account, add funds to a wallet in {BUSINESS.currency} and place
                orders for the services they need. Each order can be tracked from the dashboard, and
                orders we cannot deliver are refunded to the wallet. Our policies are published in
                full and linked from every page.
              </p>
            </div>
          </div>
          <dl className="bg-white rounded-xl border border-border divide-y divide-border text-sm self-start">
            {[
              ["Business name", BUSINESS.name],
              ["Website", BUSINESS.domain],
              ["Business type", "Digital social media marketing services"],
              ["Currency", BUSINESS.currency],
              ["Phone / WhatsApp", BUSINESS.phoneDisplay],
              ["Business office", BUSINESS.addressOneLine],
              ["Support hours", BUSINESS.supportHours],
            ].map(([k, v]) => (
              <div key={k} className="px-5 py-3.5 grid grid-cols-[8rem_1fr] gap-3">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="font-semibold text-[#0b1b33]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Policies */}
      <section id="policies" className={`${SECTION} pt-20 scroll-mt-28`}>
        <h2 className={H2}>Policies and information</h2>
        <p className="mt-3 text-muted-foreground">Read these before you order.</p>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border rounded-xl overflow-hidden">
          {POLICY_CARDS.map(({ icon: Icon, title, text, to }) => (
            <Link
              key={to}
              to={to}
              className="bg-white p-6 flex gap-4 hover:bg-accent/50 transition-colors group"
            >
              <Icon size={20} className="mt-0.5 shrink-0 text-primary" />
              <span>
                <span className="block font-bold text-[#0b1b33] group-hover:text-primary transition-colors">
                  {title}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground leading-relaxed">
                  {text}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={`${SECTION} pt-20 scroll-mt-28`}>
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10">
          <div>
            <h2 className={H2}>Frequently asked questions</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed max-w-md">
              Can't find your answer? Message us on WhatsApp and we will reply during support hours.
            </p>
          </div>
          <div className="bg-white rounded-xl border border-border divide-y divide-border">
            {faqList(name).map((f) => (
              <details key={f.q} className="group px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#0b1b33]">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="text-xl leading-none text-primary transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact + CTA */}
      <section className={`${SECTION} pt-20`}>
        <div className="rounded-xl bg-[#0b1b33] text-white p-8 md:p-12 grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
              Start with a free account
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed flex gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0" />
              <span>
                {BUSINESS.name}, {BUSINESS.addressOneLine}.{" "}
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-white"
                >
                  View on map
                </a>
              </span>
            </p>
            <p className="text-slate-300 text-sm flex gap-2.5 items-center">
              <Phone size={16} className="shrink-0" />
              <span>
                <a href={`tel:${BUSINESS.phoneIntl}`} className="font-semibold text-white">
                  {BUSINESS.phoneDisplay}
                </a>
                , {BUSINESS.supportHours}
              </span>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row md:flex-col gap-3">
            <a
              href="#auth"
              className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-[#0b1b33] hover:bg-blue-50 transition-colors"
            >
              Create free account
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 text-sm font-bold hover:bg-white/10 transition-colors"
            >
              <MessageCircle size={16} /> WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
