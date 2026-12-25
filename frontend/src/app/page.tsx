import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, FileText, MessageCircle } from "lucide-react";
import { HomePracticeDirectory } from "@/components/HomePracticeDirectory";
import {
  HeroEntrance,
  HeroParallaxFrame,
  HeroStaggerItem,
} from "@/components/MotionPrimitives";
import { Reveal } from "@/components/Reveal";
import { TypewriterText } from "@/components/TypewriterText";
import { CountUp, MaskedHeading } from "@/components/AnimatedText";
import { INDUSTRIES, PROCESS_STEPS, TESTIMONIALS } from "@/lib/data/company";
import { GENERAL_WHATSAPP_URL, SITE } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* 1. Asymmetric Editorial Hero — Pure White */}
      <section className="overflow-hidden border-b border-border bg-white pb-12 pt-8 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <HeroEntrance className="lg:col-span-7">
              <HeroStaggerItem>
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-green-dark uppercase sm:text-xs">
                  <span className="h-2 w-2 rounded-full bg-green" />
                  <span>{SITE.tagline}</span>
                </div>
              </HeroStaggerItem>

              <HeroStaggerItem>
                <h1 className="mt-4 text-[2rem] font-bold leading-[1.12] tracking-[-0.03em] text-plum sm:mt-5 sm:text-5xl lg:text-[3.5rem]">
                  <span className="text-brand-shift">Digital craft</span> for{" "}
                  <span className="block min-h-[1.2em]">
                    <TypewriterText
                      phrases={[
                        "modern websites.",
                        "AI automation.",
                        "3D visualization.",
                        "digital marketing.",
                        "IEEE projects.",
                      ]}
                    />
                  </span>
                </h1>
              </HeroStaggerItem>

              <HeroStaggerItem>
                <p className="prose-justify mt-5 max-w-[56ch] text-[15px] leading-[1.7] text-body sm:mt-6 sm:text-lg">
                  GrapeC designs and engineers responsive websites, intelligent AI automations,
                  photorealistic 3D visuals, scroll-stopping digital marketing campaigns, and
                  complete college projects with IEEE-formatted documentation.
                </p>
              </HeroStaggerItem>

              <HeroStaggerItem>
                <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <Link
                    href="/services"
                    className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-purple px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-px hover:bg-purple-hover hover:shadow-[0_8px_22px_rgba(101,0,168,0.22)]"
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <a
                    href={GENERAL_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-border px-6 py-3 text-sm font-semibold text-plum transition-colors hover:border-purple hover:text-purple"
                  >
                    <MessageCircle className="h-4 w-4 text-green-dark" />
                    <span>Talk on WhatsApp</span>
                  </a>
                  <Link
                    href="/enquiry"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-purple/30 bg-lavender/70 px-6 py-3 text-sm font-semibold text-purple transition-colors hover:border-purple hover:bg-lavender"
                  >
                    <FileText className="h-4 w-4" />
                    <span>Enquiry Form</span>
                  </Link>
                </div>
              </HeroStaggerItem>

              <HeroStaggerItem>
                <dl className="mt-9 grid max-w-xl grid-cols-2 gap-5 border-t border-border pt-6 sm:mt-12 sm:grid-cols-3 sm:gap-6 sm:pt-7">
                  <div>
                    <dt className="text-xs text-muted">Practices</dt>
                    <dd className="mt-1 font-display text-base font-bold text-plum sm:text-lg">
                      <CountUp target={5} /> Core Studios
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Starting From</dt>
                    <dd className="mt-1 font-display text-base font-bold text-plum sm:text-lg">
                      ₹4,499 / $54
                    </dd>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <dt className="text-xs text-muted">Approach</dt>
                    <dd className="mt-1 font-display text-base font-bold text-plum sm:text-lg">
                      SEO &amp; Mobile First
                    </dd>
                  </div>
                </dl>
              </HeroStaggerItem>
            </HeroEntrance>

            <HeroParallaxFrame className="lg:col-span-5">
              <figure className="overflow-hidden rounded-xl border border-border bg-neutral-soft shadow-[0_12px_36px_rgba(38,6,56,0.06)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src="/images/hero-studio.webp"
                    alt="Sunlit GrapeC digital workspace with laptop and indoor greenery"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-neutral-soft px-4 py-3 text-[11px] text-muted sm:text-xs">
                  <span>Web · AI · 3D · Marketing · Academic</span>
                  <span className="font-mono text-plum">EST. 2026</span>
                </figcaption>
              </figure>
            </HeroParallaxFrame>
          </div>
        </div>
      </section>

      {/* 2. Smooth Editorial Industries Marquee — Pure White */}
      <section className="gc-marquee-wrap overflow-hidden border-b border-border bg-white py-5">
        <div className="gc-marquee-track items-center gap-8 sm:gap-12">
          {[...INDUSTRIES, ...INDUSTRIES].map((label, i) => (
            <span
              key={`${label}-${i}`}
              className="inline-flex shrink-0 items-center gap-3 text-xs font-semibold tracking-[0.08em] text-muted uppercase sm:text-[13px]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-green" />
              <span>{label}</span>
            </span>
          ))}
        </div>
      </section>

      {/* 3. Interactive Practice Directory — Soft Lavender */}
      <section className="border-b border-border bg-lavender py-14 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-3 sm:mb-12 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-[0.14em] text-purple uppercase">
                  What We Do
                </p>
                <MaskedHeading className="mt-2.5 text-2xl font-bold tracking-tight text-plum sm:text-4xl">
                  Five focused services under one studio roof.
                </MaskedHeading>
              </div>
              <p className="prose-justify max-w-sm text-sm leading-relaxed text-body">
                Select any practice to preview deliverables, timelines, and starting packages.
              </p>
            </div>

            <HomePracticeDirectory />
          </Reveal>
        </div>
      </section>

      {/* 4. Alternating Editorial Band A — Growth, Web & Marketing (Pure White) */}
      <section className="border-b border-border bg-white py-14 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-green-dark uppercase">
                  For Startups &amp; Businesses
                </p>
                <MaskedHeading className="mt-2.5 text-2xl font-bold tracking-tight text-plum sm:text-4xl">
                  Websites that rank. Content and AI that convert.
                </MaskedHeading>
                <p className="prose-justify mt-4 text-[15px] leading-[1.72] text-body sm:text-base">
                  Whether you are launching your first company site, scaling Meta Ads with
                  edited Reels, or automating WhatsApp leads and CRM follow-ups, we build
                  practical growth systems without agency jargon.
                </p>

                <div className="mt-7 divide-y divide-border border-y border-border">
                  <Link
                    href="/services/web-development"
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-neutral-soft/60"
                  >
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-plum group-hover:text-purple sm:text-base">
                        Premium Website Services
                      </h3>
                      <p className="mt-0.5 text-xs text-muted sm:text-sm">
                        Next.js, React, E-Commerce, SaaS, Hosting, SSL &amp; SEO
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-semibold text-purple sm:text-sm">
                      ₹4,499+
                    </span>
                  </Link>

                  <Link
                    href="/services/ai-automation"
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-neutral-soft/60"
                  >
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-plum group-hover:text-purple sm:text-base">
                        Intelligent AI Automation &amp; Chatbots
                      </h3>
                      <p className="mt-0.5 text-xs text-muted sm:text-sm">
                        n8n workflows, WhatsApp bots, RAG agents &amp; CRM sync
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-semibold text-purple sm:text-sm">
                      ₹5,499+
                    </span>
                  </Link>

                  <Link
                    href="/services/digital-marketing"
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-neutral-soft/60"
                  >
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-plum group-hover:text-purple sm:text-base">
                        Digital Marketing &amp; Video Editing
                      </h3>
                      <p className="mt-0.5 text-xs text-muted sm:text-sm">
                        Reels, ad creatives, Meta Ads running, posts &amp; scheduling
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-semibold text-purple sm:text-sm">
                      ₹4,999/mo
                    </span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="overflow-hidden rounded-xl border border-border bg-neutral-soft">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src="/images/service-web.webp"
                        alt="Minimalist desk displaying a modern web interface and analytics dashboard"
                        fill
                        sizes="(max-width: 640px) 100vw, 24vw"
                        className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                    </div>
                    <p className="px-3.5 py-2.5 text-xs font-medium text-muted">
                      Web Development &amp; SEO
                    </p>
                  </div>
                  <div className="overflow-hidden rounded-xl border border-border bg-neutral-soft sm:mt-8">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src="/images/service-marketing.webp"
                        alt="Video editing timeline inside a creative studio"
                        fill
                        sizes="(max-width: 640px) 100vw, 24vw"
                        className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                    </div>
                    <p className="px-3.5 py-2.5 text-xs font-medium text-muted">
                      Video Editing &amp; Meta Ads
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Impact Numbers Strip — Deep Plum */}
      <section className="bg-plum py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <dl className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4 lg:gap-10">
            <div>
              <dt className="text-xs font-medium tracking-wider text-lavender-deep/75 uppercase">
                Specialized Studios
              </dt>
              <dd className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                <CountUp target={5} />
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium tracking-wider text-lavender-deep/75 uppercase">
                Capabilities Covered
              </dt>
              <dd className="mt-2 font-display text-3xl font-bold text-green sm:text-4xl">
                <CountUp target={109} suffix="+" />
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium tracking-wider text-lavender-deep/75 uppercase">
                Typical Delivery
              </dt>
              <dd className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                3d – 6wk
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium tracking-wider text-lavender-deep/75 uppercase">
                WhatsApp Response
              </dt>
              <dd className="mt-2 font-display text-3xl font-bold text-green sm:text-4xl">
                &lt; 2 hrs
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 6. Alternating Editorial Band B — 3D & Academic Builds (Soft Neutral) */}
      <section className="border-b border-border bg-neutral-soft py-14 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="order-2 lg:order-1 lg:col-span-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="overflow-hidden rounded-xl border border-border bg-white transition-transform duration-300 hover:-translate-y-1">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src="/images/service-3d.webp"
                        alt="Photorealistic exterior architectural render of a contemporary residence"
                        fill
                        sizes="(max-width: 640px) 100vw, 24vw"
                        className="object-cover transition-transform duration-500 hover:scale-[1.04]"
                      />
                    </div>
                    <p className="px-3.5 py-2.5 text-xs font-medium text-muted">
                      Architectural &amp; Product 3D
                    </p>
                  </div>
                  <div className="overflow-hidden rounded-xl border border-border bg-white transition-transform duration-300 hover:-translate-y-1 sm:mt-8">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src="/images/service-college.webp"
                        alt="Arduino microcontroller prototype wired on a breadboard"
                        fill
                        sizes="(max-width: 640px) 100vw, 24vw"
                        className="object-cover transition-transform duration-500 hover:scale-[1.04]"
                      />
                    </div>
                    <p className="px-3.5 py-2.5 text-xs font-medium text-muted">
                      IoT, Hardware &amp; Academic Builds
                    </p>
                  </div>
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-purple uppercase">
                  For Designers, Builders &amp; Students
                </p>
                <MaskedHeading className="mt-2.5 text-2xl font-bold tracking-tight text-plum sm:text-4xl">
                  From photorealistic 3D scenes to working university capstones.
                </MaskedHeading>
                <p className="prose-justify mt-4 text-[15px] leading-[1.72] text-body sm:text-base">
                  Present buildings and products before they are manufactured — or turn your
                  final-year syllabus into a live prototype complete with DOCX/PDF reports,
                  review PPTs, and IEEE double-column papers.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                  <Link
                    href="/services/3d-design"
                    className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-plum/20 bg-white px-5 py-2.5 text-sm font-semibold text-plum transition-colors hover:border-purple hover:text-purple"
                  >
                    <span>3D Design Services</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/services/college-projects"
                    className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-plum/20 bg-white px-5 py-2.5 text-sm font-semibold text-plum transition-colors hover:border-purple hover:text-purple"
                  >
                    <span>College Projects &amp; IEEE</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Horizontal Process Ledger — Pure White */}
      <section className="border-b border-border bg-white py-14 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-xl">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.14em] text-green-dark uppercase">
                How We Work
              </p>
              <MaskedHeading className="mt-2.5 text-2xl font-bold tracking-tight text-plum sm:text-4xl">
                Straightforward from brief to launch.
              </MaskedHeading>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-8 sm:mt-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.number} delay={i * 70} className="h-full">
                <div className="flex h-full flex-col border-t-2 border-border pt-5 transition-colors hover:border-purple sm:pt-6">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-green" />
                    <span className="font-mono text-xs font-medium text-purple">{step.number}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-plum sm:mt-4">{step.title}</h3>
                  <p className="prose-justify mt-2 text-sm leading-[1.68] text-body">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Client Voices / Editorial Testimonials — Soft Neutral */}
      <section className="border-b border-border bg-neutral-soft py-14 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-purple uppercase">
                Client Feedback
              </p>
              <MaskedHeading className="mt-2.5 text-2xl font-bold tracking-tight text-plum sm:text-4xl">
                What clients &amp; students say after delivery.
              </MaskedHeading>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.author}
                  className="flex h-full flex-col justify-between rounded-xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-purple/40 sm:p-8"
                >
                  <p className="prose-justify text-[15px] leading-[1.75] text-plum sm:text-base">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs">
                    <div>
                      <span className="block font-bold text-plum">{t.author}</span>
                      <span className="text-muted">{t.role}</span>
                    </div>
                    <span className="rounded-full bg-lavender px-2.5 py-0.5 font-semibold text-purple">
                      {t.service}
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. Standards + Deep Plum CTA Block — Lavender & Deep Plum */}
      <section className="bg-lavender py-14 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
              <div className="flex flex-col justify-center lg:col-span-7 lg:pr-8">
                <p className="text-xs font-semibold tracking-[0.14em] text-purple uppercase">
                  Built on Clarity
                </p>
                <MaskedHeading className="mt-2.5 text-2xl font-bold tracking-tight text-plum sm:text-4xl">
                  What every GrapeC client gets by default.
                </MaskedHeading>

                <ul className="mt-7 grid gap-x-8 gap-y-3.5 sm:mt-8 sm:grid-cols-2 sm:gap-y-4">
                  {[
                    "Responsive layouts tested on mobile, tablet & desktop",
                    "Semantic HTML, metadata & Core Web Vitals focus",
                    "Transparent starting prices in INR & USD",
                    "Clean documentation, source files & walkthroughs",
                    "Direct WhatsApp communication — no ticket runaround",
                    "Post-launch support windows on every package",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-plum">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-dark" strokeWidth={2.5} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between rounded-xl bg-plum p-6 text-white sm:p-10 lg:col-span-5">
                <div>
                  <span className="inline-block h-1 w-10 bg-green" />
                  <h3 className="mt-5 text-2xl font-bold leading-snug text-white sm:text-3xl">
                    Have a project, ad campaign, or syllabus ready?
                  </h3>
                  <p className="prose-justify mt-4 text-sm leading-[1.7] text-lavender-deep/85 sm:text-base">
                    Send us your idea, reference site, raw video clips, 3D scope, or university
                    guidelines. We respond with a clear plan and exact pricing.
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row lg:flex-col">
                  <a
                    href={GENERAL_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-purple px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-px hover:bg-purple-hover"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Message GrapeC on WhatsApp</span>
                  </a>
                  <Link
                    href="/support"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-green hover:text-green"
                  >
                    Submit an Inquiry Ticket
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
