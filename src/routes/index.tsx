import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Home,
});

// ─── Icons ───────────────────────────────────────────────────────────────────
function ZapIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  );
}

function FileTextIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}

function SendIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

function BarChartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <line x1="12" y1="20" x2="12" y2="10" />
      <line x1="18" y1="20" x2="18" y2="4" />
      <line x1="6" y1="20" x2="6" y2="16" />
    </svg>
  );
}

function LayersIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

function RefreshIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <polyline points="23 4 23 10 17 10" />
      <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function UsersIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  );
}

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function BriefcaseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <rect height="14" rx="2" ry="2" width="20" x="2" y="7" />
      <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

// ─── Section Wrapper ─────────────────────────────────────────────────────────
function Section({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl px-6 sm:px-8">{children}</div>
    </section>
  );
}

// ─── Navbar ──────────────────────────────────────────────────────────────────
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "How It Works", href: "#how-it-works" },
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
  ];

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-surface-200/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8">
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
            <ZapIcon className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold tracking-tight text-surface-900">
            QuoteFlow
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 sm:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-surface-500 transition-colors hover:text-surface-900"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#waitlist"
            className="rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-700 hover:shadow-md"
          >
            Join Waitlist
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-surface-500 transition-colors hover:bg-surface-100 sm:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="18" x2="20" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-surface-200 bg-white px-6 pb-6 pt-4 sm:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-surface-600 transition-colors hover:bg-surface-50"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#waitlist"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-lg bg-brand-600 px-5 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-700"
            >
              Join Waitlist
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36">
      {/* Background grid */}
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.4]" />
      <div className="bg-dot pointer-events-none absolute inset-0 opacity-[0.3]" />

      {/* Gradient orbs */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-brand-200/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-brand-300/15 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6 pb-20 sm:px-8 sm:pb-28">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700">
            <ZapIcon className="h-4 w-4" />
            AI-Powered Proposal Automation
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-surface-900 sm:text-5xl md:text-6xl lg:text-7xl">
            Turn raw project notes into{" "}
            <span className="bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">
              winning proposals
            </span>{" "}
            in seconds
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-surface-500 sm:text-xl">
            Stop spending hours formatting proposals. QuoteFlow uses AI to transform
            your rough notes into polished, professional proposals that close more
            deals — so you can focus on the work that matters.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#waitlist"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30 sm:w-auto"
            >
              Get Early Access
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-surface-200 bg-white px-8 py-3.5 text-base font-semibold text-surface-700 shadow-sm transition-all hover:border-surface-300 hover:shadow-md sm:w-auto"
            >
              See How It Works
            </a>
          </div>

          {/* Social proof */}
          <div className="mt-12 flex items-center justify-center gap-2 text-sm text-surface-400">
            <div className="flex -space-x-1">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-brand-100 text-xs font-semibold text-brand-600"
                >
                  {["JD", "MK", "AL", "RT"][i - 1]}
                </div>
              ))}
            </div>
            <span className="ml-2">
              <span className="font-semibold text-surface-700">500+</span> businesses
              on the waitlist
            </span>
          </div>
        </div>

        {/* Preview mockup */}
        <div className="mt-16 mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-2xl border border-surface-200 bg-white shadow-2xl shadow-brand-600/5">
            <div className="flex items-center gap-2 border-b border-surface-200 bg-surface-50 px-5 py-3">
              <div className="h-3 w-3 rounded-full bg-red-400" />
              <div className="h-3 w-3 rounded-full bg-yellow-400" />
              <div className="h-3 w-3 rounded-full bg-green-400" />
              <div className="ml-4 rounded-md border border-surface-200 bg-white px-3 py-1 text-xs text-surface-400">
                quoteflow.app / new-proposal
              </div>
            </div>
            <div className="bg-white p-6 sm:p-10">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-3">
                  <div className="h-4 w-24 rounded bg-surface-200" />
                  <div className="h-10 w-full rounded-lg border border-surface-200 bg-surface-50 p-3">
                    <div className="h-4 w-3/4 rounded bg-surface-200" />
                  </div>
                  <div className="h-4 w-20 rounded bg-surface-200" />
                  <div className="h-24 w-full rounded-lg border border-surface-200 bg-surface-50 p-3">
                    <div className="h-4 w-full rounded bg-surface-200" />
                    <div className="mt-2 h-4 w-5/6 rounded bg-surface-200" />
                    <div className="mt-2 h-4 w-2/3 rounded bg-surface-200" />
                  </div>
                </div>
                <div className="space-y-3 rounded-xl border-2 border-brand-200 bg-brand-50/50 p-5">
                  <div className="flex items-center gap-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-600 text-white">
                      <ZapIcon className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-sm font-semibold text-brand-700">AI-Generated Proposal</span>
                  </div>
                  <div className="h-5 w-3/4 rounded bg-white" />
                  <div className="h-5 w-full rounded bg-white" />
                  <div className="h-5 w-5/6 rounded bg-white" />
                  <div className="h-5 w-2/3 rounded bg-white" />
                  <div className="mt-3 h-5 w-1/3 rounded-full bg-brand-600/20" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ────────────────────────────────────────────────────────────
const steps = [
  {
    number: "01",
    title: "Input your notes",
    description:
      "Jot down your project requirements, scope, and pricing — just like you would in a text message or email. No templates, no formatting.",
    icon: FileTextIcon,
  },
  {
    number: "02",
    title: "AI generates your proposal",
    description:
      "QuoteFlow's AI instantly structures your notes into a polished, professional proposal with the right layout, tone, and formatting.",
    icon: ZapIcon,
  },
  {
    number: "03",
    title: "Send & close the deal",
    description:
      "Review, customize, and send with one click. Track when clients open it, and let automated follow-ups nudge them toward signing.",
    icon: SendIcon,
  },
];

function HowItWorks() {
  return (
    <Section id="how-it-works" className="bg-surface-50">
      <div className="mx-auto max-w-xl text-center">
        <span className="rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-700">
          How It Works
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-surface-900 sm:text-4xl">
          From notes to proposal in 3 simple steps
        </h2>
        <p className="mt-4 text-lg text-surface-500">
          No more wrestling with document templates or copy-pasting from spreadsheets.
          QuoteFlow handles the busywork so you can focus on closing.
        </p>
      </div>

      <div className="mt-16 grid gap-8 sm:grid-cols-3">
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <div key={i} className="group relative rounded-2xl bg-white p-8 shadow-sm ring-1 ring-surface-200 transition-all hover:shadow-md hover:ring-brand-200">
              <div className="mb-4 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-3xl font-bold text-surface-200">{step.number}</span>
              </div>
              <h3 className="text-xl font-semibold text-surface-900">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-surface-500">{step.description}</p>
            </div>
          );
        })}
      </div>

      {/* Connection arrows (desktop) */}
      <div className="mt-4 hidden justify-center gap-8 sm:flex">
        {[0, 1].map((i) => (
          <div key={i} className="flex items-center gap-3 text-brand-300">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-brand-300" />
            <ArrowRightIcon className="h-5 w-5" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-brand-300" />
          </div>
        ))}
      </div>
    </Section>
  );
}

// ─── Features ────────────────────────────────────────────────────────────────
const features = [
  {
    title: "Professional Templates",
    description:
      "Polished, client-ready proposal templates that look like they took hours to design — because your brand deserves to look professional.",
    icon: LayersIcon,
  },
  {
    title: "Smart Formatting",
    description:
      "AI that understands context. Scope of work, pricing tables, timelines, and terms are structured automatically from your raw notes.",
    icon: BarChartIcon,
  },
  {
    title: "Follow-Up Automation",
    description:
      "Automated email sequences that gently remind prospects to review and sign. No more awkward 'just checking in' emails.",
    icon: RefreshIcon,
  },
  {
    title: "One-Click Send & Track",
    description:
      "Send proposals directly from QuoteFlow and get notified the moment a client opens, reopens, or spends time on your proposal.",
    icon: SendIcon,
  },
  {
    title: "Team Collaboration",
    description:
      "Invite your team to collaborate on proposals in real-time. Perfect for agencies and multi-contractor projects.",
    icon: UsersIcon,
  },
  {
    title: "Brand Customization",
    description:
      "Add your logo, colors, and custom domain. Every proposal reinforces your brand and builds trust with potential clients.",
    icon: HomeIcon,
  },
];

function Features() {
  return (
    <Section id="features">
      <div className="mx-auto max-w-xl text-center">
        <span className="rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-700">
          Features
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-surface-900 sm:text-4xl">
          Everything you need to close more deals
        </h2>
        <p className="mt-4 text-lg text-surface-500">
          QuoteFlow combines AI-powered generation with professional delivery tools
          so you can send proposals that win.
        </p>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, i) => {
          const Icon = feature.icon;
          return (
            <div
              key={i}
              className="group rounded-xl border border-surface-200 bg-white p-6 transition-all hover:border-brand-200 hover:shadow-md"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-surface-900">{feature.title}</h3>
              <p className="mt-2 leading-relaxed text-surface-500">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

// ─── Target Audience ─────────────────────────────────────────────────────────
const audiences = [
  {
    title: "Home Service Pros",
    description:
      "Plumbers, electricians, landscapers, and contractors — send polished quotes that beat the competition every time.",
    icon: HomeIcon,
  },
  {
    title: "Creative Agencies",
    description:
      "Marketing, design, and SEO agencies — create stunning proposals that showcase your expertise and win retainers.",
    icon: BriefcaseIcon,
  },
  {
    title: "Independent Pros",
    description:
      "Freelancers and consultants — spend less time on admin and more time doing the work you love.",
    icon: UsersIcon,
  },
];

function TargetAudience() {
  return (
    <Section id="audience" className="bg-surface-50">
      <div className="mx-auto max-w-xl text-center">
        <span className="rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-700">
          Who It's For
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-surface-900 sm:text-4xl">
          Built for service businesses that send proposals every day
        </h2>
        <p className="mt-4 text-lg text-surface-500">
          Whether you're a one-person operation or a growing agency, QuoteFlow scales
          with your business.
        </p>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-3">
        {audiences.map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-surface-200">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-surface-900">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-surface-500">{item.description}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

// ─── Pricing ─────────────────────────────────────────────────────────────────
const plans = [
  {
    name: "Freemium",
    price: "$0",
    period: "forever",
    description: "Get started with zero commitment.",
    features: ["3 free proposals", "Basic templates", "Standard formatting", "Email support"],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$29",
    period: "/month",
    description: "For pros who send proposals regularly.",
    features: [
      "Unlimited proposals",
      "Custom branding & logos",
      "Automated email follow-ups",
      "Proposal tracking & analytics",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Agency",
    price: "$79",
    period: "/month",
    description: "For teams and growing agencies.",
    features: [
      "Everything in Professional",
      "5 team members included",
      "CRM integrations",
      "Advanced analytics & reporting",
      "Custom domains",
      "Dedicated account manager",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

function Pricing() {
  return (
    <Section id="pricing">
      <div className="mx-auto max-w-xl text-center">
        <span className="rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-700">
          Pricing
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-surface-900 sm:text-4xl">
          Simple, transparent pricing
        </h2>
        <p className="mt-4 text-lg text-surface-500">
          Start for free. Upgrade when you're ready to scale.
        </p>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-3 lg:gap-6">
        {plans.map((plan, i) => (
          <div
            key={i}
            className={`relative flex flex-col rounded-2xl p-8 ${
              plan.highlighted
                ? "border-2 border-brand-500 bg-white shadow-xl shadow-brand-600/10"
                : "border border-surface-200 bg-white shadow-sm"
            }`}
          >
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-4 py-1 text-xs font-semibold text-white">
                Most Popular
              </div>
            )}

            <div className="mb-6">
              <h3 className="text-xl font-semibold text-surface-900">{plan.name}</h3>
              <p className="mt-1 text-sm text-surface-500">{plan.description}</p>
            </div>

            <div className="mb-6">
              <span className="text-4xl font-extrabold text-surface-900">{plan.price}</span>
              <span className="ml-1 text-sm text-surface-400">{plan.period}</span>
            </div>

            <ul className="mb-8 flex-1 space-y-3">
              {plan.features.map((feature, j) => (
                <li key={j} className="flex items-start gap-3">
                  <CheckIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-500" />
                  <span className="text-sm text-surface-600">{feature}</span>
                </li>
              ))}
            </ul>

            <a
              href="#waitlist"
              className={`inline-flex w-full items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition-all ${
                plan.highlighted
                  ? "bg-brand-600 text-white shadow-sm hover:bg-brand-700 hover:shadow-md"
                  : "border-2 border-surface-200 bg-white text-surface-700 hover:border-surface-300 hover:shadow-sm"
              }`}
            >
              {plan.cta}
            </a>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ─── CTA / Waitlist ──────────────────────────────────────────────────────────
function CTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <Section id="waitlist" className="bg-surface-900">
      <div className="mx-auto max-w-2xl text-center">
        <span className="rounded-full bg-brand-500/20 px-4 py-1.5 text-sm font-semibold text-brand-300">
          Get Early Access
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Be the first to transform your proposal workflow
        </h2>
        <p className="mt-4 text-lg text-surface-400">
          Join 500+ businesses on the waitlist. Get early access, exclusive pricing,
          and help shape the future of QuoteFlow.
        </p>

        {submitted ? (
          <div className="mt-10 rounded-2xl border border-brand-500/30 bg-brand-950/50 p-8">
            <CheckIcon className="mx-auto h-12 w-12 text-brand-400" />
            <p className="mt-4 text-xl font-semibold text-white">You're on the list!</p>
            <p className="mt-2 text-surface-400">
              We'll be in touch soon with early access details.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mx-auto mt-10 flex max-w-md gap-3">
            <div className="relative flex-1">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-xl border border-surface-700 bg-surface-800 px-4 py-3.5 text-sm text-white placeholder-surface-400 outline-none transition-all focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-700 hover:shadow-xl"
            >
              Join Free
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </form>
        )}

        <p className="mt-4 text-xs text-surface-500">
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </Section>
  );
}

// ─── Footer ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-surface-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8">
        <div className="grid gap-8 sm:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2">
            <a href="#" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
                <ZapIcon className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold tracking-tight text-surface-900">
                QuoteFlow
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-surface-500">
              AI-powered proposal automation for service businesses. Turn raw notes
              into winning proposals in seconds.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold text-surface-900">Product</h4>
            <ul className="mt-4 space-y-3">
              {["How It Works", "Features", "Pricing", "FAQ"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-sm text-surface-500 transition-colors hover:text-surface-900"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-surface-900">Company</h4>
            <ul className="mt-4 space-y-3">
              {["About", "Blog", "Contact", "Privacy"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-surface-500 transition-colors hover:text-surface-900"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-surface-200 pt-8 sm:flex-row">
          <p className="text-xs text-surface-400">
            &copy; {new Date().getFullYear()} QuoteFlow. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-surface-400 transition-colors hover:text-surface-600">
              Twitter
            </a>
            <a href="#" className="text-xs text-surface-400 transition-colors hover:text-surface-600">
              LinkedIn
            </a>
            <a href="#" className="text-xs text-surface-400 transition-colors hover:text-surface-600">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Home Page ───────────────────────────────────────────────────────────────
function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <TargetAudience />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
