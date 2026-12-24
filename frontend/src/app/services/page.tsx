import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { HeroEntrance, HeroParallaxFrame, HeroStaggerItem } from "@/components/MotionPrimitives";
import { CountUp, MaskedHeading } from "@/components/AnimatedText";
import { SERVICES } from "@/lib/data/services";
import { GENERAL_WHATSAPP_URL, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services — Web, AI Automation, 3D Design, College Projects & Digital Marketing",
  description:
    "Explore GrapeC's five specialized digital practices: website development, AI automation and chatbots, 3D design visualization, college projects with IEEE reports, and digital marketing.",
  alternates: { canonical: `${SITE.url}/services/` },
  openGraph: {
    title: "Services — Web, AI, 3D, College Projects & Digital Marketing | GrapeC",
    description:
      "Transparent INR/USD packages across five core digital practices with direct WhatsApp support.",
    url: `${SITE.url}/services/`,
    images: [{ url: "/images/hero-studio.webp", width: 1400, height: 933, alt: "GrapeC Services" }],
  },
};

export default function ServicesOverviewPage() {
  return (
    <>
      <section className="overflow-hidden border-b border-border bg-white py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <HeroEntrance className="lg:col-span-7">
              <HeroStaggerItem>
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-green-dark uppercase">
                  <span className="h-2 w-2 rounded-full bg-green" />
                  <span>Our Services</span>
                </p>
              </HeroStaggerItem>
              <HeroStaggerItem>
                <h1 className="mt-4 text-[2rem] font-bold leading-[1.12] tracking-tight text-plum sm:text-5xl">
                  <span className="text-brand-shift">Five specialized practices</span> built for
                  real outcomes.
                </h1>
              </HeroStaggerItem>
              <HeroStaggerItem>
                <p className="prose-justify mt-5 max-w-2xl text-[15px] leading-[1.72] text-body sm:text-lg">
                  Every GrapeC service has its own dedicated page with full capability scope,
                  transparent INR/USD packages, timelines, FAQs, and direct WhatsApp
                  consultation.
                </p>
              </HeroStaggerItem>
              <HeroStaggerItem>
                <dl className="mt-8 grid max-w-md grid-cols-3 gap-5 border-t border-border pt-6">
                  <div>
                    <dt className="text-xs text-muted">Studios</dt>
                    <dd className="mt-1 font-display text-xl font-bold text-plum">
                      <CountUp target={5} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Capabilities</dt>
                    <dd className="mt-1 font-display text-xl font-bold text-plum">
                      <CountUp target={109} suffix="+" />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Starting At</dt>
                    <dd className="mt-1 font-display text-xl font-bold text-plum">₹4,499</dd>
                  </div>
                </dl>
              </HeroStaggerItem>
            </HeroEntrance>

            <HeroParallaxFrame className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-border bg-neutral-soft shadow-[0_12px_34px_rgba(38,6,56,0.06)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src="/images/hero-studio.webp"
                    alt="GrapeC digital studio environment"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </HeroParallaxFrame>
          </div>
        </div>
      </section>

      {/* Practice Cards */}
      <section className="border-b border-border bg-lavender/55 py-12 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:space-y-10 sm:px-8">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.slug} delay={idx * 45}>
              <article className="group overflow-hidden rounded-xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(38,6,56,0.07)]">
                <div className="grid lg:grid-cols-12">
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden bg-neutral-soft lg:col-span-5 lg:aspect-auto lg:min-h-[320px] ${
                      idx % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>

                  <div
                    className={`flex flex-col justify-between p-5 sm:p-10 lg:col-span-7 ${
                      idx % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-medium text-purple">
                          Practice {service.number} · {service.timelineSummary}
                        </span>
                        <span className="rounded-full bg-green-tint px-3 py-0.5 font-semibold text-green-dark">
                          From {service.startingPrice}
                        </span>
                      </div>
                      <MaskedHeading as="h2" className="mt-4 text-xl font-bold text-plum sm:text-3xl">
                        {service.title}
                      </MaskedHeading>
                      <p className="prose-justify mt-3 text-sm leading-[1.72] text-body sm:text-base">
                        {service.subtitle}
                      </p>

                      <ul className="mt-5 grid gap-2 sm:mt-6 sm:grid-cols-2">
                        {service.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2 text-sm text-plum">
                            <Check className="h-4 w-4 shrink-0 text-green-dark" strokeWidth={2.5} />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-col gap-3 border-t border-border pt-5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 sm:pt-6">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-purple px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-px hover:bg-purple-hover"
                      >
                        <span>Open {service.shortTitle}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <span className="text-center text-xs text-muted sm:text-left">
                        {service.capabilities.length}+ capabilities &amp; full pricing breakdown
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Quick Comparison Matrix (Scrollable on Mobile) */}
      <section className="bg-white py-14 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-purple uppercase">
                  At a Glance
                </p>
                <MaskedHeading className="mt-2 text-2xl font-bold tracking-tight text-plum sm:text-3xl">
                  Compare all 5 practices
                </MaskedHeading>
              </div>
              <span className="text-xs font-medium text-muted md:hidden">
                Swipe table to compare →
              </span>
            </div>

            <div className="mt-8 overflow-x-auto rounded-xl border border-border">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead className="bg-lavender text-xs font-semibold tracking-wider text-plum uppercase">
                  <tr>
                    <th className="px-5 py-4">Service</th>
                    <th className="px-5 py-4">Starting Price</th>
                    <th className="px-5 py-4">Typical Timeline</th>
                    <th className="px-5 py-4">Key Focus</th>
                    <th className="px-5 py-4 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-white">
                  {SERVICES.map((s) => (
                    <tr key={s.slug} className="transition-colors hover:bg-neutral-soft/70">
                      <td className="px-5 py-4 font-bold text-plum">
                        <span className="mr-2 font-mono text-xs text-purple">{s.number}</span>
                        {s.shortTitle}
                      </td>
                      <td className="px-5 py-4 font-mono text-xs font-semibold text-green-dark">
                        {s.startingPrice}
                      </td>
                      <td className="px-5 py-4 text-body">{s.timelineSummary}</td>
                      <td className="px-5 py-4 text-xs text-muted">
                        {s.highlights.slice(0, 2).join(" · ")}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Link
                          href={`/services/${s.slug}`}
                          className="font-semibold text-purple hover:underline"
                        >
                          View →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-plum py-14 text-white sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Not sure which service fits your idea?
            </h2>
            <p className="mt-2 text-sm text-lavender-deep/80 sm:text-base">
              Tell us what you are building — we&apos;ll recommend the simplest path forward.
            </p>
          </div>
          <a
            href={GENERAL_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-purple px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-px hover:bg-purple-hover sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Talk to GrapeC</span>
          </a>
        </div>
      </section>
    </>
  );
}
