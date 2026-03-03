"use client";

import { useEffect, useRef } from "react";

/* ─────────────────────── Scroll reveal hook ─────────────────────── */
function useScrollReveal() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* ─────────────────────────── Data ─────────────────────────── */
const trustedCompanies = [
  "TechCorp",
  "NovaPay",
  "Meridian",
  "CloudBase",
  "FinWise",
];

const features = [
  {
    title: "Smart Analytics",
    description:
      "Deep dive into your spending patterns with AI-driven insights that uncover hidden trends and opportunities.",
    iconGradient: "from-cyan to-blue-500",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
  },
  {
    title: "Real-time Tracking",
    description:
      "Monitor every transaction as it happens with instant notifications and live dashboard updates.",
    iconGradient: "from-purple to-pink-500",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "AI Predictions",
    description:
      "Leverage machine learning models to forecast cash flow, detect anomalies, and plan ahead confidently.",
    iconGradient: "from-cyan to-emerald-400",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
      </svg>
    ),
  },
  {
    title: "Secure Encryption",
    description:
      "Bank-grade AES-256 encryption protects your data at rest and in transit. SOC 2 Type II certified.",
    iconGradient: "from-purple to-cyan",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: "Team Collaboration",
    description:
      "Share dashboards, set permissions, and collaborate in real-time with your finance team effortlessly.",
    iconGradient: "from-amber-400 to-purple",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
  },
  {
    title: "Custom Reports",
    description:
      "Generate beautiful, shareable reports tailored to your KPIs with one click. Export to PDF or CSV.",
    iconGradient: "from-cyan to-purple",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
];

const steps = [
  {
    num: "01",
    title: "Sign Up",
    description: "Create your free account in under 60 seconds. No credit card required.",
  },
  {
    num: "02",
    title: "Connect Accounts",
    description: "Securely link your bank accounts, cards, and wallets with one-tap integrations.",
  },
  {
    num: "03",
    title: "Get Insights",
    description: "Receive AI-powered recommendations and watch your financial clarity transform instantly.",
  },
];

const pricingTiers = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "Perfect for individuals getting started",
    features: [
      "1 bank account",
      "Basic analytics",
      "Monthly reports",
      "Mobile app access",
      "Email support",
    ],
    cta: "Get Started Free",
    popular: false,
  },
  {
    name: "Growth",
    price: "$19",
    period: "/mo",
    description: "For professionals who need more power",
    features: [
      "Unlimited accounts",
      "Advanced AI analytics",
      "Real-time alerts",
      "Custom dashboards",
      "Team collaboration (5)",
      "Priority support",
      "API access",
    ],
    cta: "Start 14-Day Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$49",
    period: "/mo",
    description: "For teams that demand the best",
    features: [
      "Everything in Growth",
      "Unlimited team members",
      "Custom integrations",
      "Dedicated account manager",
      "SSO & SAML",
      "99.99% uptime SLA",
      "On-premise option",
      "Custom AI models",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

const footerLinks = {
  Product: ["Features", "Pricing", "Integrations", "Changelog", "API Docs"],
  Company: ["About", "Blog", "Careers", "Press", "Partners"],
  Resources: ["Documentation", "Help Center", "Community", "Status", "Security"],
  Legal: ["Privacy", "Terms", "Cookie Policy", "GDPR"],
};

/* ─────────────────────── Components ─────────────────────── */

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-navy-border/50 bg-navy/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan to-purple">
            <svg className="h-4.5 w-4.5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            Solara<span className="text-cyan">.</span>
          </span>
        </a>

        {/* Links */}
        <div className="hidden items-center gap-8 md:flex">
          {["Features", "How It Works", "Pricing"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/ /g, "-")}`}
              className="text-sm text-slate-400 transition-colors duration-300 hover:text-white"
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#pricing"
            className="hidden text-sm font-medium text-slate-300 transition-colors hover:text-white sm:block"
          >
            Log in
          </a>
          <a
            href="#cta"
            className="rounded-full bg-gradient-to-r from-cyan to-purple px-5 py-2 text-sm font-semibold text-white transition-all duration-300 hover:shadow-[0_0_24px_rgba(0,212,255,0.35)] hover:scale-105"
          >
            Start Free
          </a>
        </div>
      </div>
    </nav>
  );
}

/* ── Mock dashboard ── */
function MockDashboard() {
  const barHeights = [40, 65, 50, 80, 60, 90, 75, 95, 55, 70, 85, 100];
  return (
    <div className="relative mx-auto w-full max-w-2xl animate-float">
      {/* Outer glow */}
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-cyan/20 via-purple/10 to-cyan/20 blur-2xl" />

      {/* Dashboard card */}
      <div className="relative overflow-hidden rounded-2xl border border-navy-border bg-navy-card/90 shadow-2xl shadow-black/40">
        {/* Top bar */}
        <div className="flex items-center gap-2 border-b border-navy-border px-5 py-3">
          <div className="h-3 w-3 rounded-full bg-red-500/70" />
          <div className="h-3 w-3 rounded-full bg-yellow-500/70" />
          <div className="h-3 w-3 rounded-full bg-green-500/70" />
          <span className="ml-3 text-xs text-slate-500">dashboard.solara.finance</span>
        </div>

        <div className="p-5 sm:p-6">
          {/* Stat row */}
          <div className="mb-6 grid grid-cols-3 gap-3 sm:gap-4">
            {[
              { label: "Total Balance", value: "$184,290", change: "+12.5%", up: true },
              { label: "Monthly Income", value: "$24,800", change: "+8.2%", up: true },
              { label: "Investments", value: "$67,430", change: "+23.1%", up: true },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className="rounded-xl border border-navy-border/60 bg-navy/60 p-3 sm:p-4"
                style={{ animation: `fade-in-up 0.6s ease-out ${0.2 + i * 0.15}s both` }}
              >
                <p className="text-[10px] sm:text-xs text-slate-500 font-medium uppercase tracking-wider">
                  {stat.label}
                </p>
                <p className="mt-1 text-base sm:text-xl font-bold text-white font-display">
                  {stat.value}
                </p>
                <span className={`mt-0.5 inline-block text-[10px] sm:text-xs font-semibold ${stat.up ? "text-emerald-400" : "text-red-400"}`}>
                  {stat.change}
                </span>
              </div>
            ))}
          </div>

          {/* Chart area */}
          <div className="rounded-xl border border-navy-border/60 bg-navy/40 p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">Revenue Overview</span>
              <div className="flex items-center gap-3 text-[10px] text-slate-500">
                <span className="flex items-center gap-1">
                  <span className="inline-block h-2 w-2 rounded-full bg-cyan" />
                  Income
                </span>
                <span className="flex items-center gap-1">
                  <span className="inline-block h-2 w-2 rounded-full bg-purple" />
                  Expenses
                </span>
              </div>
            </div>

            {/* Bar chart */}
            <div className="flex items-end justify-between gap-[3px] sm:gap-1.5" style={{ height: 120 }}>
              {barHeights.map((h, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-[2px]">
                  <div
                    className="w-full rounded-t-sm animate-bar-grow"
                    style={{
                      height: `${h}%`,
                      background: i % 2 === 0
                        ? "linear-gradient(to top, #00d4ff, #0ea5e9)"
                        : "linear-gradient(to top, #8b5cf6, #a78bfa)",
                      animationDelay: `${0.8 + i * 0.06}s`,
                    }}
                  />
                </div>
              ))}
            </div>

            {/* X-axis labels */}
            <div className="mt-2 flex justify-between text-[8px] sm:text-[10px] text-slate-600">
              {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(
                (m) => (
                  <span key={m}>{m}</span>
                )
              )}
            </div>
          </div>

          {/* Bottom mini cards */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-navy-border/60 bg-navy/60 p-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan/10">
                  <svg className="h-4 w-4 text-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500">Savings Rate</p>
                  <p className="text-sm font-bold text-white">34.2%</p>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-navy-border/60 bg-navy/60 p-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple/10">
                  <svg className="h-4 w-4 text-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500">Risk Score</p>
                  <p className="text-sm font-bold text-white">Low</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────── Page ─────────────────────── */
export default function Home() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-navy font-sans text-foreground">
      <Navbar />

      {/* ━━━━━━━━━━ HERO ━━━━━━━━━━ */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-16">
        {/* Background effects */}
        <div className="pointer-events-none absolute inset-0">
          {/* Large blurred orbs */}
          <div className="absolute left-1/4 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/[0.07] blur-[120px] animate-hero-glow" />
          <div className="absolute right-1/4 bottom-1/4 h-[400px] w-[400px] translate-x-1/2 translate-y-1/2 rounded-full bg-purple/[0.07] blur-[120px] animate-hero-glow" style={{ animationDelay: "2s" }} />
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl w-full">
          <div className="flex flex-col items-center text-center">
            {/* Badge */}
            <div
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-navy-border bg-navy-card/60 px-4 py-1.5 text-xs font-medium text-slate-400 backdrop-blur-sm"
              style={{ animation: "fade-in-up 0.6s ease-out 0.1s both" }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
              </span>
              Now with AI-powered predictions
            </div>

            {/* Headline */}
            <h1
              className="font-display text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
              style={{ animation: "fade-in-up 0.8s ease-out 0.2s both" }}
            >
              <span className="text-gradient-white">Your Finances,</span>
              <br />
              <span className="text-gradient-cyan">Simplified.</span>
            </h1>

            {/* Subtitle */}
            <p
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg md:text-xl"
              style={{ animation: "fade-in-up 0.8s ease-out 0.35s both" }}
            >
              Harness AI-powered insights to track spending, forecast cash flow,
              and grow your wealth — all from one beautiful dashboard.
            </p>

            {/* CTAs */}
            <div
              className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
              style={{ animation: "fade-in-up 0.8s ease-out 0.5s both" }}
            >
              <a
                href="#cta"
                className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-blue-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan/25 transition-all duration-300 hover:shadow-cyan/40 hover:scale-105"
              >
                Start Free
                <svg
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
              <a
                href="#how-it-works"
                className="group inline-flex items-center gap-2 rounded-full border border-navy-border px-8 py-3.5 text-sm font-semibold text-slate-300 transition-all duration-300 hover:border-slate-600 hover:text-white hover:bg-white/[0.03]"
              >
                <svg className="h-4 w-4 text-cyan" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Watch Demo
              </a>
            </div>

            {/* Dashboard Preview */}
            <div
              className="mt-16 w-full sm:mt-20"
              style={{ animation: "fade-in-up 1s ease-out 0.7s both" }}
            >
              <MockDashboard />
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy to-transparent" />
      </section>

      {/* ━━━━━━━━━━ TRUSTED BY ━━━━━━━━━━ */}
      <section className="relative border-y border-navy-border/40 bg-navy-light/50 py-12 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6">
          <p className="reveal mb-8 text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Trusted by forward-thinking teams
          </p>
          {/* Marquee */}
          <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-24 bg-gradient-to-r from-navy-light/50 to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-24 bg-gradient-to-l from-navy-light/50 to-transparent" />
            <div className="flex animate-marquee whitespace-nowrap">
              {[...trustedCompanies, ...trustedCompanies].map((name, i) => (
                <span
                  key={`${name}-${i}`}
                  className="mx-8 inline-block text-2xl font-bold tracking-tight text-slate-600/50 font-display sm:mx-12 sm:text-3xl"
                >
                  {name}
                </span>
              ))}
              {[...trustedCompanies, ...trustedCompanies].map((name, i) => (
                <span
                  key={`${name}-dup-${i}`}
                  className="mx-8 inline-block text-2xl font-bold tracking-tight text-slate-600/50 font-display sm:mx-12 sm:text-3xl"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━ FEATURES ━━━━━━━━━━ */}
      <section id="features" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          {/* Section header */}
          <div className="reveal mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-cyan">
              Features
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Everything you need to{" "}
              <span className="text-gradient-cyan">master your money</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
              Powerful tools wrapped in an intuitive interface, designed for
              humans — not accountants.
            </p>
          </div>

          {/* Grid */}
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <div
                key={f.title}
                className={`reveal reveal-delay-${i + 1} glass glass-hover group rounded-2xl p-6 sm:p-7`}
              >
                {/* Icon */}
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${f.iconGradient} text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}
                >
                  {f.icon}
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━ HOW IT WORKS ━━━━━━━━━━ */}
      <section id="how-it-works" className="relative py-24 sm:py-32 overflow-hidden">
        {/* Background accent */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-purple/[0.04] blur-[150px]" />

        <div className="relative mx-auto max-w-7xl px-6">
          {/* Section header */}
          <div className="reveal mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-purple">
              How It Works
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Up and running in{" "}
              <span className="text-gradient-cyan">three steps</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
              No complicated setup. No hidden fees. Just sign up and start seeing results.
            </p>
          </div>

          {/* Steps */}
          <div className="mt-16 grid gap-8 md:grid-cols-3 md:gap-0">
            {steps.map((s, i) => (
              <div
                key={s.num}
                className={`reveal reveal-delay-${i + 1} relative flex flex-col items-center text-center md:px-8`}
              >
                {/* Connector line (desktop) */}
                {i < steps.length - 1 && (
                  <div className="pointer-events-none absolute right-0 top-10 hidden h-[2px] w-full translate-x-1/2 md:block">
                    <div className="h-full w-full bg-gradient-to-r from-cyan/40 to-purple/40" />
                  </div>
                )}

                {/* Number circle */}
                <div className="relative z-10 mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-navy-border bg-navy-card shadow-xl">
                  <span className="font-display text-2xl font-extrabold text-gradient-cyan">
                    {s.num}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white">
                  {s.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-400">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━ PRICING ━━━━━━━━━━ */}
      <section id="pricing" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          {/* Section header */}
          <div className="reveal mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-cyan">
              Pricing
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Simple, transparent{" "}
              <span className="text-gradient-cyan">pricing</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
              Start free and scale as you grow. No surprise charges, ever.
            </p>
          </div>

          {/* Cards */}
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {pricingTiers.map((tier, i) => (
              <div
                key={tier.name}
                className={`reveal reveal-delay-${i + 1} relative flex flex-col rounded-2xl ${
                  tier.popular
                    ? "pricing-popular z-10 md:scale-105"
                    : ""
                }`}
              >
                <div
                  className={`flex flex-1 flex-col rounded-2xl border p-7 sm:p-8 ${
                    tier.popular
                      ? "border-transparent bg-navy-card"
                      : "border-navy-border bg-navy-card/60"
                  }`}
                >
                  {/* Popular label */}
                  {tier.popular && (
                    <div className="mb-4 inline-flex self-start rounded-full bg-gradient-to-r from-cyan to-purple px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                      Most Popular
                    </div>
                  )}

                  <h3 className="font-display text-lg font-bold text-white">
                    {tier.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {tier.description}
                  </p>

                  {/* Price */}
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="font-display text-4xl font-extrabold text-white sm:text-5xl">
                      {tier.price}
                    </span>
                    {tier.period && (
                      <span className="text-base text-slate-500">
                        {tier.period}
                      </span>
                    )}
                  </div>

                  {/* Divider */}
                  <div className="my-6 h-px bg-navy-border" />

                  {/* Features */}
                  <ul className="flex-1 space-y-3">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm text-slate-300">
                        <svg
                          className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2.5}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        {feat}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <a
                    href="#cta"
                    className={`mt-8 block rounded-xl py-3 text-center text-sm font-semibold transition-all duration-300 ${
                      tier.popular
                        ? "bg-gradient-to-r from-cyan to-blue-500 text-white shadow-lg shadow-cyan/20 hover:shadow-cyan/40 hover:scale-[1.02]"
                        : "border border-navy-border bg-navy/60 text-slate-300 hover:border-slate-600 hover:text-white hover:bg-white/[0.03]"
                    }`}
                  >
                    {tier.cta}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━ CTA SECTION ━━━━━━━━━━ */}
      <section id="cta" className="relative py-24 sm:py-32 overflow-hidden">
        {/* Background effects */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/3 top-0 h-[400px] w-[400px] rounded-full bg-cyan/[0.06] blur-[120px]" />
          <div className="absolute right-1/3 bottom-0 h-[400px] w-[400px] rounded-full bg-purple/[0.06] blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <div className="reveal">
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-cyan">
              Get Started
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              Start making smarter{" "}
              <span className="text-gradient-cyan">decisions today</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-slate-400 sm:text-lg">
              Join over 10,000 professionals who trust Solara to manage and grow
              their finances. Free forever — no credit card needed.
            </p>

            {/* Email signup */}
            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <div className="relative w-full max-w-sm">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="h-13 w-full rounded-xl border border-navy-border bg-navy-card/80 pl-5 pr-4 text-sm text-white placeholder-slate-500 outline-none transition-all duration-300 focus:border-cyan/50 focus:ring-2 focus:ring-cyan/20 backdrop-blur-sm"
                />
              </div>
              <button
                type="button"
                className="h-13 w-full rounded-xl bg-gradient-to-r from-cyan to-blue-500 px-8 text-sm font-semibold text-white shadow-lg shadow-cyan/20 transition-all duration-300 hover:shadow-cyan/40 hover:scale-[1.02] sm:w-auto"
              >
                Start Free Trial
              </button>
            </div>

            <p className="mt-4 text-xs text-slate-500">
              No credit card required. Cancel anytime.
            </p>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━ FOOTER ━━━━━━━━━━ */}
      <footer className="border-t border-navy-border/40 bg-navy-light/30 pt-16 pb-8">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-6">
            {/* Brand */}
            <div className="lg:col-span-2">
              <a href="#" className="inline-flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan to-purple">
                  <svg className="h-4.5 w-4.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <span className="font-display text-lg font-bold tracking-tight text-white">
                  Solara<span className="text-cyan">.</span>
                </span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
                AI-powered financial insights for modern teams. Track, predict,
                and grow your wealth effortlessly.
              </p>
              {/* Social */}
              <div className="mt-6 flex gap-3">
                {["X", "GH", "LI", "YT"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-navy-border bg-navy-card/40 text-xs font-bold text-slate-500 transition-all duration-300 hover:border-cyan/30 hover:text-cyan"
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>

            {/* Link groups */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-sm font-semibold text-white">{title}</h4>
                <ul className="mt-4 space-y-2.5">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-slate-500 transition-colors duration-300 hover:text-slate-300"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-navy-border/40 pt-8 sm:flex-row">
            <p className="text-xs text-slate-600">
              &copy; {new Date().getFullYear()} Solara Finance. All rights reserved.
            </p>
            <p className="text-xs text-slate-600">
              Designed by{" "}
              <span className="font-semibold text-slate-400">Dark Matter</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
