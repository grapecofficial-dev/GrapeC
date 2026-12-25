import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { HeroEntrance, HeroParallaxFrame, HeroStaggerItem } from "@/components/MotionPrimitives";
import { CountUp, MaskedHeading } from "@/components/AnimatedText";
import { ABOUT_MILESTONES } from "@/lib/data/company";
import { GENERAL_WHATSAPP_URL, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About GrapeC — Our Story, Craft & Digital Studio",
  description:
    "Learn about GrapeC, a modern digital service company helping startups, businesses, and students build fast websites, AI automations, 3D visuals, digital marketing campaigns, and academic projects.",
  alternates: { canonical: `${SITE.url}/about/` },
  openGraph: {
    title: "About GrapeC — Our Story, Craft & Digital Studio",
    description:
      "A focused digital service company spanning Web, AI, 3D, Digital Marketing & Academic Builds.",
    url: `${SITE.url}/about/`,
    images: [{ url: "/images/about-team.webp", width: 1400, height: 933, alt: "GrapeC Team" }],
  },
};

const PRINCIPLES = [
  {
    number: "01",
    title: "Craft Over Templates",
    description:
      "Every interface, automation workflow, render, and academic report is structured from the brief up — never slapped together from generic copy-paste layouts.",
  },
  {
    number: "02",
    title: "Radical Pricing Clarity",
    description:
      "We publish honest starting ranges in both INR and USD and confirm exact scope before work starts, so there are zero surprise bills mid-project.",
  },
  {
    number: "03",
    title: "Direct Human Communication",
    description:
      "You speak directly with the people designing and building your project over WhatsApp and email — clear updates, practical advice, fast turnaround.",
  },
  {
    number: "04",
    title: "Built to Outlast Launch",
    description:
      "Fast Core Web Vitals, clean semantic SEO, documented automation pipelines, organized source files, and post-launch support windows on every tier.",
  },
];

const STACK_GROUPS = [
  {
    practice: "Web Engineering",
    tools: "Next.js, React, TypeScript, Node.js, Tailwind CSS, Vercel, AWS, SSL & SEO",
  },
  {
    practice: "AI & Automation",
    tools: "n8n, Zapier, Make, OpenAI, Claude, RAG Pipelines, WhatsApp Business API, Webhooks",
  },
  {
    practice: "3D Visualization",
    tools: "Blender, 3ds Max, Cinema 4D, V-Ray, Unity / Unreal Ready Assets, PBR Workflows",
  },
  {
    practice: "Academic & IoT",
    tools: "ESP32, Arduino, Raspberry Pi, MQTT, Firebase, OpenCV, LaTeX, DOCX, IEEE Standards",
  },
  {
    practice: "Digital Marketing",
    tools: "Premiere Pro, After Effects, CapCut Pro, Meta Ads Manager, Pixel/CAPI, Canva / Figma, GA4",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden border-b border-border bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <HeroEntrance className="lg:col-span-6">
              <HeroStaggerItem>
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-green-dark uppercase">
                  <span className="h-2 w-2 rounded-full bg-green" />
                  <span>About GrapeC</span>
                </p>
              </HeroStaggerItem>
              <HeroStaggerItem>
                <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-plum sm:text-5xl">
                  <span className="text-brand-shift">A focused digital service company</span> built
                  for real work.
                </h1>
              </HeroStaggerItem>
              <HeroStaggerItem>
                <p className="prose-justify mt-5 max-w-xl text-base leading-[1.72] text-body sm:text-lg">
                  GrapeC brings four practical digital disciplines together under one roof — Web
                  Development, AI Automation, 3D Design, and College Projects &amp; Reports — so
                  startups, growing companies, and students never have to juggle disconnected
                  vendors.
                </p>
              </HeroStaggerItem>
              <HeroStaggerItem>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/services"
                    className="lq dark inline-flex min-h-[46px] items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold"
                  >
                    <span>Explore Services</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/careers"
                    className="lq inline-flex min-h-[46px] items-center rounded-md px-6 py-3 text-sm font-semibold"
                  >
                    <span>Join the Team</span>
                  </Link>
                </div>
              </HeroStaggerItem>
              <HeroStaggerItem>
                <dl className="mt-9 grid max-w-sm grid-cols-2 gap-6 border-t border-border pt-6">
                  <div>
                    <dt className="text-xs text-muted">Core Disciplines</dt>
                    <dd className="mt-1 font-display text-xl font-bold text-plum">
                      <CountUp target={5} /> Studios
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Capabilities</dt>
                    <dd className="mt-1 font-display text-xl font-bold text-plum">
                      <CountUp target={109} suffix="+" /> Services
                    </dd>
                  </div>
                </dl>
              </HeroStaggerItem>
            </HeroEntrance>

            <HeroParallaxFrame className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-border bg-neutral-soft shadow-[0_12px_34px_rgba(38,6,56,0.06)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src="/images/about-team.webp"
                    alt="GrapeC designers and engineers collaborating around a studio table with laptops"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <p className="border-t border-border px-4 py-3 text-xs text-muted">
                  Small, hands-on builders working across engineering, AI, 3D, and research.
                </p>
              </div>
            </HeroParallaxFrame>
          </div>
        </div>
      </section>

      {/* Story & Philosophy — Soft Lavender */}
      <section className="border-b border-border bg-lavender py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold tracking-[0.14em] text-purple uppercase">
                  Our Story
                </p>
                <MaskedHeading className="mt-2.5 text-3xl font-bold tracking-tight text-plum">
                  Started with a simple promise: clarity and quality.
                </MaskedHeading>
                <div className="mt-8 overflow-hidden rounded-xl border border-border bg-white p-4">
                  <Image
                    src="/brand/grapec-logo.webp"
                    alt="GrapeC — Digital Service Company official logo"
                    width={420}
                    height={460}
                    className="mx-auto h-auto w-full max-w-[200px] object-contain"
                  />
                </div>
              </div>
              <div className="prose-justify space-y-5 text-base leading-[1.82] text-body lg:col-span-8">
                <p>
                  We started GrapeC because too many small businesses, founders, and students
                  faced the same frustration: inflated agency quotes for simple websites,
                  overcomplicated AI buzzwords without working automations, or rushed student
                  project handoffs with broken code and poorly formatted reports.
                </p>
                <p>
                  Our response is straightforward. Pair modern engineering tools — Next.js,
                  React, Node.js, n8n, OpenAI, Blender, and embedded IoT platforms — with
                  disciplined visual design, honest documentation, and transparent pricing
                  anyone can understand upfront.
                </p>
                <p>
                  Today, GrapeC serves clients across India and internationally with the same
                  hands-on standards: clean deliverables, clear timelines, responsive
                  communication on WhatsApp, and dependable post-delivery support.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Principles — White Hairline Grid */}
      <section className="border-b border-border bg-white py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-green-dark uppercase">
                How We Think
              </p>
              <MaskedHeading className="mt-2.5 text-3xl font-bold tracking-tight text-plum sm:text-4xl">
                Four principles behind every deliverable.
              </MaskedHeading>
            </div>

            <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
              {PRINCIPLES.map((item) => (
                <div key={item.number} className="border-t border-border pt-6">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-green" />
                    <span className="font-mono text-xs text-purple">{item.number}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-plum">{item.title}</h3>
                  <p className="prose-justify mt-2 text-sm leading-[1.7] text-body sm:text-base">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Tools & Ecosystem — Soft Neutral */}
      <section className="border-b border-border bg-neutral-soft py-14 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-purple uppercase">
                Technology &amp; Craft
              </p>
              <MaskedHeading className="mt-2.5 text-2xl font-bold tracking-tight text-plum sm:text-3xl">
                Tools we trust in production.
              </MaskedHeading>
            </div>

            <dl className="mt-10 divide-y divide-border border-y border-border">
              {STACK_GROUPS.map((row) => (
                <div
                  key={row.practice}
                  className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <dt className="text-sm font-bold text-plum sm:col-span-4">{row.practice}</dt>
                  <dd className="text-sm leading-relaxed text-body sm:col-span-8">{row.tools}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Studio Journey Milestones — Pure White */}
      <section className="bg-white py-14 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-green-dark uppercase">
                Growth Path
              </p>
              <MaskedHeading className="mt-2.5 text-2xl font-bold tracking-tight text-plum sm:text-3xl">
                How our studio evolved.
              </MaskedHeading>
            </div>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {ABOUT_MILESTONES.map((m) => (
                <div key={m.phase} className="border-t-2 border-border pt-6 transition-colors hover:border-purple">
                  <span className="font-mono text-xs font-semibold text-purple">{m.phase}</span>
                  <h3 className="mt-3 text-lg font-bold text-plum">{m.title}</h3>
                  <p className="prose-justify mt-2 text-sm leading-[1.7] text-body">{m.description}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Direct Contacts by Department */}
      <section className="border-t border-border bg-lavender/60 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-purple uppercase">
              Direct Email Directory
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-plum sm:text-3xl">
              Reach the right desk directly.
            </h2>
          </div>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { role: "Support & Projects", email: SITE.email },
              { role: "Careers & Hiring", email: SITE.hrEmail },
              { role: "Founder", email: SITE.founderEmail },
              { role: "CEO & Partnerships", email: SITE.ceoEmail },
            ].map((item) => (
              <div key={item.email} className="rounded-xl border border-border bg-white p-5">
                <dt className="text-xs font-semibold tracking-wider text-muted uppercase">
                  {item.role}
                </dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${item.email}`}
                    className="break-all font-mono text-sm font-semibold text-purple hover:underline"
                  >
                    {item.email}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-plum py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Want to work with GrapeC?
            </h2>
            <p className="mt-2 text-sm text-lavender-deep/80 sm:text-base">
              Start a conversation directly — whether it&apos;s a new build, partnership, or
              academic project.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={GENERAL_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="lq dark inline-flex min-h-[46px] items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp GrapeC</span>
            </a>
            <Link
              href="/support"
              className="lq on-dark inline-flex min-h-[46px] items-center rounded-md px-6 py-3 text-sm font-semibold"
            >
              <span>Contact &amp; Support</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
