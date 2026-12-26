import React from "react";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Banknote,
  Camera,
  Check,
  Clock,
  CreditCard,
  FileText,
  Headphones,
  Landmark,
  LayoutDashboard,
  ListChecks,
  Lock,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Play,
  RefreshCw,
  RotateCcw,
  Send,
  ShieldCheck,
  Smartphone,
  ThumbsUp,
  TrendingUp,
  UserPlus,
  Wallet,
  Zap,
} from "lucide-react";
import { PublicLayout } from "@/components/site/PublicLayout";
import { useBranding } from "@/components/site/useBranding";
import { LoginForm } from "@/components/auth/LoginForm";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { BUSINESS, MAPS_URL } from "@/lib/business";

const SERVICES = [
  {
    platform: "Instagram",
    icon: Camera,
    tile: "bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af]",
    text: "Grow profiles, posts and reels.",
    offers: ["Followers", "Likes", "Reels & video views", "Comments"],
  },
  {
    platform: "Facebook",
    icon: ThumbsUp,
    tile: "bg-[#1877f2]",
    text: "Build up pages, posts and videos.",
    offers: ["Page likes", "Followers", "Post engagement", "Video views"],
  },
  {
    platform: "YouTube",
    icon: Play,
    tile: "bg-[#e11d1d]",
    text: "Help your channel and videos get discovered.",
    offers: ["Views", "Likes", "Subscribers"],
  },
  {
    platform: "Telegram",
    icon: Send,
    tile: "bg-[#229ed9]",
    text: "Grow channels and groups.",
    offers: ["Channel members", "Post views", "Reactions"],
  },
] as const;

const FACTS = [
  { icon: Package, title: "Digital only", text: "Ordered and delivered online. Nothing is shipped." },
  { icon: Banknote, title: `Prices in ${BUSINESS.currency}`, text: "Every price is shown in rupees before you order." },
  { icon: RefreshCw, title: "Automatic refunds", text: "Undelivered orders return to your wallet." },
  { icon: Headphones, title: "Daily support", text: `Call or WhatsApp, ${BUSINESS.supportHours}.` },
] as const;

const WHY = [
  { icon: Zap, title: "Orders start automatically", text: "No waiting for manual approval. Most orders begin within minutes." },
  { icon: Lock, title: "No password needed", text: "We only need the public link or username. We never ask for your login." },
  { icon: Wallet, title: "One wallet for everything", text: `Top up once in ${BUSINESS.currency} and spend it across every service.` },
  { icon: Activity, title: "Live order tracking", text: "See the status of every order from Pending to Completed in your dashboard." },
  { icon: RefreshCw, title: "Refunds to your wallet", text: "Failed or partial orders are refunded for the part we could not deliver." },
  { icon: Headphones, title: "Real support, every day", text: `Reach a person by call or WhatsApp, ${BUSINESS.supportHours}.` },
] as const;

const STEPS = [
  { icon: UserPlus, title: "Create your account", text: "Sign up with your mobile number or email in under a minute." },
  { icon: Wallet, title: "Add funds", text: `Top up your wallet in ${BUSINESS.currency} with an available payment method.` },
  { icon: ListChecks, title: "Place an order", text: "Pick a service, paste your public link, choose a quantity and confirm." },
  { icon: TrendingUp, title: "Track delivery", text: "Follow each order from your dashboard until it shows Completed." },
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
      className="bg-white text-foreground p-6 sm:p-10 flex flex-col justify-center scroll-mt-28"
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
const H2 = "text-3xl md:text-4xl font-extrabold tracking-tight text-[#1c1417]";
const ICON_TILE =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary";

function SectionHead({ title, text }: { title: string; text?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className={H2}>{title}</h2>
      {text && <p className="mt-3 text-muted-foreground leading-relaxed">{text}</p>}
    </div>
  );
}

/** A small, clearly-labelled sample of the order screen. No real customer data. */
function OrderPreview() {
  const rows = [
    { icon: Camera, tile: "bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af]", label: "Instagram followers", status: "Completed", done: 100 },
    { icon: Play, tile: "bg-[#e11d1d]", label: "YouTube views", status: "In progress", done: 62 },
    { icon: Send, tile: "bg-[#229ed9]", label: "Telegram members", status: "Pending", done: 8 },
  ];
  return (
    <div className="rounded-2xl bg-black/20 border border-white/20 p-4 max-w-md">
      <div className="flex items-center justify-between px-1 pb-3 text-xs text-slate-300">
        <span className="inline-flex items-center gap-1.5 font-semibold text-white">
          <LayoutDashboard size={14} /> Your orders
        </span>
        <span>Example</span>
      </div>
      <ul className="space-y-2.5">
        {rows.map(({ icon: Icon, tile, label, status, done }) => (
          <li key={label} className="rounded-xl bg-white p-3.5 flex items-center gap-3">
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white ${tile}`}>
              <Icon size={18} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-sm font-bold text-[#1c1417]">{label}</p>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    done === 100
                      ? "bg-emerald-100 text-emerald-700"
                      : done > 50
                        ? "bg-sky-100 text-sky-700"
                        : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {status}
                </span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-slate-100">
                <div
                  className={`h-1.5 rounded-full ${done === 100 ? "bg-emerald-500" : "bg-primary"}`}
                  style={{ width: `${done}%` }}
                />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The full public page. `/`, `/login` and `/register` all render this, so a
 * visitor always lands on the complete business page (services, policies,
 * address, FAQ, footer) with the sign-in card already open on the right tab.
 */
export function LandingPage({ initialTab = "login" }: { initialTab?: "login" | "register" }) {
  const { name, whatsappUrl } = useBranding();

  return (
    <PublicLayout>
      {/* Hero: bold crimson panel + sign-in card */}
      <section className={`${SECTION} pt-6 md:pt-8`}>
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] rounded-3xl overflow-hidden bg-white border border-border shadow-2xl shadow-rose-950/10">
          <div className="relative text-white p-8 md:p-12 bg-gradient-to-br from-[#c8102e] via-[#a50f2b] to-[#5e0a1a] overflow-hidden">
            <div className="hero-grid absolute inset-0" aria-hidden="true" />
            <div className="absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-white/10" aria-hidden="true" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-sm font-semibold">
                <MapPin size={14} /> Social media marketing, Lahore, Pakistan
              </span>
              <h1 className="mt-5 text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.08]">
                {name}: social media services you can order online
              </h1>
              <p className="mt-5 text-base md:text-lg text-rose-50/90 leading-relaxed max-w-xl">
                Grow your Instagram, Facebook, YouTube and Telegram. Add funds in {BUSINESS.currency},
                place an order, and follow it from your dashboard until it is delivered.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#auth"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-[#a50f2b] shadow-lg shadow-black/20 hover:bg-rose-50 transition-colors"
                >
                  Get started free <ArrowRight size={16} />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-bold hover:bg-white/20 transition-colors"
                >
                  <ListChecks size={16} /> View services
                </a>
              </div>

              <ul className="mt-8 flex flex-wrap gap-2.5 text-xs font-semibold">
                {[
                  { icon: Zap, t: "Orders start automatically" },
                  { icon: ShieldCheck, t: "No password needed" },
                  { icon: CreditCard, t: "PayFast and transfer" },
                  { icon: Headphones, t: "Daily support" },
                ].map(({ icon: Icon, t }) => (
                  <li key={t} className="inline-flex items-center gap-2 rounded-lg bg-black/20 px-3 py-2">
                    <Icon size={14} /> {t}
                  </li>
                ))}
              </ul>

              <div className="mt-9 hidden md:block">
                <OrderPreview />
              </div>
            </div>
          </div>

          <AuthCard initialTab={initialTab} />
        </div>
      </section>

      {/* Facts bar */}
      <section className="mt-8 bg-white border-y border-border">
        <dl className={`${SECTION} grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 divide-y sm:divide-y-0 lg:divide-x divide-border`}>
          {FACTS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="py-6 flex gap-4 lg:px-6 first:lg:pl-0 last:lg:pr-0">
              <span className={ICON_TILE}>
                <Icon size={20} />
              </span>
              <div>
                <dt className="font-bold text-[#1c1417]">{title}</dt>
                <dd className="mt-0.5 text-sm text-muted-foreground leading-relaxed">{text}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      {/* Services */}
      <section id="services" className={`${SECTION} pt-20 scroll-mt-28`}>
        <SectionHead
          title="Services by platform"
          text="Choose the platform you want to grow. The full list with live prices, speed and refill rules is inside your dashboard."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(({ platform, icon: Icon, tile, text, offers }) => (
            <article
              key={platform}
              className="flex flex-col rounded-2xl bg-white border border-border p-6 hover:border-primary/40 hover:shadow-lg hover:shadow-rose-950/5 transition-all"
            >
              <span className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-md ${tile}`}>
                <Icon size={26} />
              </span>
              <h3 className="mt-5 text-xl font-extrabold text-[#1c1417]">{platform}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#1c1417]">
                {offers.map((o) => (
                  <li key={o} className="flex items-center gap-2.5">
                    <Check size={15} className="shrink-0 text-emerald-600" /> {o}
                  </li>
                ))}
              </ul>
              <a
                href="#auth"
                className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-bold text-primary hover:gap-2.5 transition-all"
              >
                Order now <ArrowRight size={15} />
              </a>
            </article>
          ))}
        </div>
        <p className="mt-5 text-xs text-muted-foreground max-w-3xl">
          Availability, speed and prices can vary by category, so check the live details in your
          dashboard before ordering. {name} is not affiliated with or endorsed by any social media
          platform.
        </p>
      </section>

      {/* Why us */}
      <section className="mt-20 bg-white border-y border-border">
        <div className={`${SECTION} py-20`}>
          <SectionHead
            title="Why order with us"
            text="Simple ordering, clear rules and a team you can actually reach."
          />
          <div className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4">
                <span className={ICON_TILE}>
                  <Icon size={20} />
                </span>
                <div>
                  <h3 className="font-bold text-[#1c1417]">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className={`${SECTION} pt-20 scroll-mt-28`}>
        <SectionHead title="How it works" text="Four steps from sign-up to delivery." />
        <ol className="relative mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-7 left-[12%] right-[12%] border-t-2 border-dashed border-primary/30"
          />
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="relative text-center md:px-2">
              <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-rose-950/20 ring-8 ring-background">
                <Icon size={24} />
                <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#1c1417] text-xs font-bold">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-5 font-bold text-[#1c1417]">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Payments */}
      <section id="payments" className={`${SECTION} pt-20 scroll-mt-28`}>
        <div className="rounded-2xl bg-gradient-to-br from-[#a50f2b] to-[#5e0a1a] text-white p-7 md:p-12 grid gap-10 md:grid-cols-[0.9fr_1.4fr] items-center">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight">Payment methods</h2>
            <p className="mt-3 text-slate-300 leading-relaxed">
              Add funds to your wallet in {BUSINESS.currency}. We never see or store your card
              details.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 text-sm text-rose-200">
              <Lock size={15} /> Payments are processed on secure pages
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: CreditCard,
                title: "PayFast",
                text: "Pay online with supported cards, bank accounts and mobile wallets on PayFast's secure page.",
                tag: "Online",
              },
              {
                icon: Landmark,
                title: "Bank or mobile wallet transfer",
                text: "Send the payment and submit the details. Our team verifies it, normally within a few hours.",
                tag: "Manual verification",
              },
            ].map(({ icon: Icon, title, text, tag }) => (
              <div key={title} className="rounded-xl bg-white text-[#1c1417] p-6">
                <div className="flex items-center justify-between">
                  <span className={ICON_TILE}>
                    <Icon size={22} />
                  </span>
                  <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-primary">
                    {tag}
                  </span>
                </div>
                <p className="mt-4 font-extrabold">{title}</p>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{text}</p>
              </div>
            ))}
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
            <ul className="mt-6 flex flex-wrap gap-3 text-sm font-semibold text-[#1c1417]">
              {[
                { icon: BadgeCheck, t: "Policies published in full" },
                { icon: Smartphone, t: "Works on mobile" },
                { icon: Clock, t: "Support every day" },
              ].map(({ icon: Icon, t }) => (
                <li key={t} className="inline-flex items-center gap-2 rounded-full bg-white border border-border px-4 py-2">
                  <Icon size={16} className="text-primary" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <dl className="bg-white rounded-2xl border border-border divide-y divide-border text-sm self-start overflow-hidden">
            <div className="px-5 py-3 bg-[#1c1417] text-white font-bold">Business details</div>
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
                <dd className="font-semibold text-[#1c1417]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Policies */}
      <section id="policies" className={`${SECTION} pt-20 scroll-mt-28`}>
        <SectionHead title="Policies and information" text="Read these before you order." />
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {POLICY_CARDS.map(({ icon: Icon, title, text, to }) => (
            <Link
              key={to}
              to={to}
              className="group flex gap-4 rounded-2xl bg-white border border-border p-5 hover:border-primary/40 hover:shadow-lg hover:shadow-rose-950/5 transition-all"
            >
              <span className={ICON_TILE}>
                <Icon size={20} />
              </span>
              <span className="flex-1">
                <span className="flex items-center justify-between font-bold text-[#1c1417] group-hover:text-primary transition-colors">
                  {title}
                  <ArrowRight size={16} className="shrink-0 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </span>
                <span className="mt-1 block text-sm text-muted-foreground leading-relaxed">{text}</span>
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
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#25d366] px-5 py-3 text-sm font-bold text-[#06351a] hover:brightness-95 transition"
            >
              <MessageCircle size={17} /> Chat on WhatsApp
            </a>
          </div>
          <div className="bg-white rounded-2xl border border-border divide-y divide-border">
            {faqList(name).map((f) => (
              <details key={f.q} className="group px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#1c1417]">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-lg leading-none text-primary transition-transform group-open:rotate-45"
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
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#c8102e] via-[#a50f2b] to-[#5e0a1a] text-white p-8 md:p-12 grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10 blur-[60px]" aria-hidden="true" />
          <div className="relative space-y-4">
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
          <div className="relative flex flex-col sm:flex-row md:flex-col gap-3">
            <a
              href="#auth"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-[#a50f2b] hover:bg-rose-50 transition-colors"
            >
              <UserPlus size={16} /> Create free account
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
