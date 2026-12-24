import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { ServiceFaqAccordion } from "@/components/ServiceFaqAccordion";
import { HeroEntrance, HeroParallaxFrame, HeroStaggerItem } from "@/components/MotionPrimitives";
import { CountUp, MaskedHeading } from "@/components/AnimatedText";
import { SERVICES, type ServiceData } from "@/lib/data/services";
import { GENERAL_WHATSAPP_URL, SITE } from "@/lib/site";

interface ServicePageViewProps {
  service: ServiceData;
}

export function ServicePageView({ service }: ServicePageViewProps) {
  const siblings = SERVICES.filter((s) => s.slug !== service.slug);

  const numericPrices = (service.plans || [])
    .map((p) => {
      const m = p.specialPrice.replace(/,/g, "").match(/₹(\d+)/);
      return m ? Number(m[1]) : null;
    })
    .filter((v): v is number => v !== null);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.shortTitle,
    description: service.seoDescription,
    url: `${SITE.url}/services/${service.slug}`,
    provider: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
    areaServed: "Worldwide",
    ...(numericPrices.length > 0
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "INR",
            lowPrice: Math.min(...numericPrices),
            highPrice: Math.max(...numericPrices),
            offerCount: numericPrices.length,
          },
        }
      : {}),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.url}/services` },
      {
        "@type": "ListItem",
        position: 3,
        name: service.shortTitle,
        item: `${SITE.url}/services/${service.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* 1. Split Editorial Service Hero — Pure White */}
      <section className="border-b border-border bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1.5 text-xs text-muted">
            <Link href="/" className="hover:text-purple">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/services" className="hover:text-purple">
              Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-plum">{service.shortTitle}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <HeroEntrance className="lg:col-span-7">
              <HeroStaggerItem>
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-green-dark uppercase">
                  <span className="h-2 w-2 rounded-full bg-green" />
                  <span>Service {service.number} · {service.shortTitle}</span>
                </div>
              </HeroStaggerItem>

              <HeroStaggerItem>
                <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-plum sm:text-5xl">
                  <span className="text-brand-shift">{service.title}</span>
                </h1>
              </HeroStaggerItem>

              <HeroStaggerItem>
                <p className="prose-justify mt-5 max-w-2xl text-base leading-[1.72] text-body sm:text-lg">
                  {service.subtitle}
                </p>
              </HeroStaggerItem>

              <HeroStaggerItem>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#packages"
                    className="inline-flex items-center gap-2 rounded-md bg-purple px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-px hover:bg-purple-hover"
                  >
                    <span>{service.plans ? "View Pricing Plans" : "Explore Domains & Formats"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={GENERAL_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 text-sm font-semibold text-plum transition-colors hover:border-purple hover:text-purple"
                  >
                    <MessageCircle className="h-4 w-4 text-green-dark" />
                    <span>Ask on WhatsApp</span>
                  </a>
                </div>
              </HeroStaggerItem>

              <HeroStaggerItem>
                <dl className="mt-10 grid max-w-xl grid-cols-2 gap-6 border-t border-border pt-6 sm:grid-cols-3">
                  <div>
                    <dt className="text-xs text-muted">Starting From</dt>
                    <dd className="mt-1 text-base font-bold text-plum">{service.startingPrice}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Typical Timeline</dt>
                    <dd className="mt-1 text-base font-bold text-plum">{service.timelineSummary}</dd>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <dt className="text-xs text-muted">Capabilities</dt>
                    <dd className="mt-1 text-base font-bold text-plum">
                      <CountUp target={service.capabilities.length} suffix="+" /> Covered
                    </dd>
                  </div>
                </dl>
              </HeroStaggerItem>
            </HeroEntrance>

            <HeroParallaxFrame className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-border bg-neutral-soft shadow-[0_12px_34px_rgba(38,6,56,0.06)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-border bg-neutral-soft px-4 py-3 text-xs text-muted">
                  <span>{service.shortTitle}</span>
                  <span className="font-mono text-plum">GrapeC Studio</span>
                </div>
              </div>
            </HeroParallaxFrame>
          </div>
        </div>
      </section>

      {/* 2. Capabilities Ledger — Soft Lavender */}
      <section className="border-b border-border bg-lavender py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-purple uppercase">
                Full Scope
              </p>
              <MaskedHeading className="mt-2.5 text-3xl font-bold tracking-tight text-plum sm:text-4xl">
                {service.capabilitiesTitle}
              </MaskedHeading>
            </div>

            <ul className="mt-10 grid border-t border-border sm:grid-cols-2 lg:grid-cols-3">
              {service.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-center gap-3 border-b border-border py-3.5 pr-5 text-sm font-medium text-plum"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-green" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 3. Transparent Pricing (Web / AI / 3D) */}
      {service.plans && (
        <section id="packages" className="scroll-mt-20 bg-white py-18 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.14em] text-green-dark uppercase">
                  Packages
                </p>
                <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-plum sm:text-4xl">
                  {service.pricingTitle || "Transparent Pricing"}
                </h2>
                {service.pricingSubtitle && (
                  <p className="mt-3 text-base text-body">{service.pricingSubtitle}</p>
                )}
              </div>

              <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {service.plans.map((plan) => {
                  const featured = Boolean(plan.badge);
                  return (
                    <article
                      key={plan.name}
                      className={`flex h-full flex-col rounded-xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(38,6,56,0.07)] sm:p-6 ${
                        featured
                          ? "border-purple border-t-4 bg-lavender/45"
                          : "border-border bg-white hover:border-purple/40"
                      }`}
                    >
                      <div className="flex min-h-[26px] items-center justify-between gap-2">
                        <h3 className="text-lg font-bold text-plum">{plan.name}</h3>
                        {plan.badge && (
                          <span className="rounded-full bg-green-tint px-2.5 py-0.5 text-[11px] font-semibold text-green-dark whitespace-nowrap">
                            {plan.badge}
                          </span>
                        )}
                      </div>

                      <div className="mt-5 border-b border-border pb-5">
                        <p className="text-xs text-muted">Starting from</p>
                        {plan.originalPrice ? (
                          <div className="mt-1">
                            <p className="text-xs text-muted line-through">{plan.originalPrice}</p>
                            <p className="mt-1 text-xs font-semibold tracking-wide text-green-dark uppercase">
                              Special Offer
                            </p>
                            <p className="mt-0.5 font-display text-2xl font-bold text-plum">
                              {plan.specialPrice}
                            </p>
                          </div>
                        ) : (
                          <p className="mt-2 font-display text-3xl font-bold text-plum">
                            {plan.specialPrice}
                          </p>
                        )}
                      </div>

                      <dl className="mt-5 space-y-2.5 border-b border-border pb-5 text-xs">
                        {plan.specs.map((spec) => (
                          <div key={spec.label} className="flex items-baseline justify-between gap-3">
                            <dt className="shrink-0 text-muted">{spec.label}</dt>
                            <dd className="text-right font-semibold text-plum">{spec.value}</dd>
                          </div>
                        ))}
                      </dl>

                      <ul className="mt-5 flex-1 space-y-2.5 text-sm text-body">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-dark" strokeWidth={2.5} />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <a
                        href={plan.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors ${
                          featured
                            ? "bg-purple text-white hover:bg-purple-hover"
                            : "border border-plum/20 bg-white text-plum hover:border-purple hover:bg-lavender hover:text-purple"
                        }`}
                      >
                        <span>{plan.ctaLabel}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </article>
                  );
                })}
              </div>

              <p className="mt-8 rounded-lg border border-border bg-neutral-soft px-5 py-3.5 text-sm text-body">
                <strong className="font-semibold text-plum">Note:</strong> {service.pricingNote}
              </p>
            </Reveal>
          </div>
        </section>
      )}

      {/* 3b. College Projects & Reports Groups */}
      {service.groups && (
        <div id="packages" className="scroll-mt-20">
          {service.groups.map((group, groupIdx) => (
            <section
              key={group.title}
              className={`border-b border-border py-18 sm:py-22 ${
                groupIdx % 2 === 0 ? "bg-white" : "bg-neutral-soft"
              }`}
            >
              <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <Reveal>
                  <div className="max-w-2xl">
                    <p className="font-mono text-xs font-medium tracking-wider text-green-dark uppercase">
                      Section 0{groupIdx + 1}
                    </p>
                    <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-plum sm:text-4xl">
                      {group.title}
                    </h2>
                    <p className="mt-3 text-base text-body">{group.subtitle}</p>
                  </div>

                  <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {group.items.map((item) => (
                      <article
                        key={item.name}
                        className={`flex h-full flex-col rounded-xl border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(38,6,56,0.07)] sm:p-6 ${
                          item.highlighted
                            ? "border-purple border-t-4 bg-lavender/45"
                            : "border-border bg-white hover:border-purple/40"
                        }`}
                      >
                        <span
                          className={`inline-flex w-fit rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            item.highlighted
                              ? "bg-green-tint text-green-dark"
                              : "bg-lavender text-purple"
                          }`}
                        >
                          {item.badge}
                        </span>

                        <h3 className="mt-4 text-xl font-bold text-plum">{item.name}</h3>

                        <dl className="mt-4 space-y-2 border-y border-border py-4 text-xs">
                          {item.specs.map((spec) => (
                            <div key={spec.label} className="flex items-start justify-between gap-2">
                              <dt className="text-muted">{spec.label}</dt>
                              <dd className="text-right font-semibold text-plum">{spec.value}</dd>
                            </div>
                          ))}
                        </dl>

                        <ul className="mt-4 flex-1 space-y-2.5 text-sm text-body">
                          {item.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2.5">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-dark" strokeWidth={2.5} />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>

                        <a
                          href={item.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors ${
                            item.highlighted
                              ? "bg-purple text-white hover:bg-purple-hover"
                              : "border border-plum/20 bg-white text-plum hover:border-purple hover:bg-lavender hover:text-purple"
                          }`}
                        >
                          <span>{item.ctaLabel}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </article>
                    ))}
                  </div>

                  {groupIdx === service.groups!.length - 1 && (
                    <p className="mt-8 rounded-lg border border-border bg-white px-5 py-3.5 text-sm text-body">
                      <strong className="font-semibold text-plum">Note:</strong> {service.pricingNote}
                    </p>
                  )}
                </Reveal>
              </div>
            </section>
          ))}
        </div>
      )}

      {/* 4. Editorial Long-Form Overview & SEO Narrative — Soft Neutral */}
      <section className="border-b border-border bg-neutral-soft py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold tracking-[0.14em] text-purple uppercase">
                  How GrapeC Delivers
                </p>
                <h2 className="mt-2.5 text-2xl font-bold leading-snug tracking-tight text-plum sm:text-3xl">
                  {service.editorialTitle}
                </h2>
                <div className="mt-6 h-0.5 w-12 bg-green" />
                <p className="prose-justify mt-5 text-sm leading-[1.7] text-muted">
                  Need a custom quote tailored to your exact scope or deadline? Reach our team
                  directly or submit a tracked inquiry on our Support page.
                </p>
                {service.secondaryImage && (
                  <div className="mt-6 overflow-hidden rounded-xl border border-border bg-white">
                    <div className="relative aspect-[4/3] w-full">
                      <Image
                        src={service.secondaryImage}
                        alt={`${service.shortTitle} strategy and analytics`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 32vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                )}
                <div className="mt-6 flex flex-col items-start gap-3">
                  <Link
                    href="/support"
                    className="link-underline text-sm font-semibold text-purple"
                  >
                    <span>Submit a project brief</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="prose-justify space-y-5 text-[15px] leading-[1.82] text-body sm:text-base lg:col-span-8">
                {service.editorialParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                {service.tools && service.tools.length > 0 && (
                  <div className="mt-8 border-t border-border pt-6">
                    <p className="text-xs font-semibold tracking-[0.12em] text-plum uppercase">
                      Tools &amp; Platforms We Use
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {service.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-border bg-white px-3 py-1 font-mono text-xs text-plum"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4b. Tailored Delivery Milestones — Pure White */}
      {service.milestones && service.milestones.length > 0 && (
        <section className="border-b border-border bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <Reveal>
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-[0.14em] text-green-dark uppercase">
                  Workflow
                </p>
                <MaskedHeading className="mt-2 text-2xl font-bold tracking-tight text-plum sm:text-3xl">
                  How we deliver {service.shortTitle.toLowerCase()}
                </MaskedHeading>
              </div>
              <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {service.milestones.map((m) => (
                  <div key={m.step} className="border-t-2 border-border pt-5 transition-colors hover:border-purple">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-green" />
                      <span className="font-mono text-xs font-medium text-purple">{m.step}</span>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-plum">{m.title}</h3>
                    <p className="prose-justify mt-1.5 text-sm leading-[1.68] text-body">{m.detail}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* 4c. Service-Specific FAQs — Soft Lavender */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="border-b border-border bg-lavender/60 py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-8">
            <Reveal>
              <div className="mb-8 text-center">
                <p className="text-xs font-semibold tracking-[0.14em] text-purple uppercase">
                  Common Questions
                </p>
                <MaskedHeading className="mt-2 text-2xl font-bold tracking-tight text-plum sm:text-3xl">
                  {service.shortTitle} FAQs
                </MaskedHeading>
              </div>
              <ServiceFaqAccordion items={service.faqs} />
            </Reveal>
          </div>
        </section>
      )}

      {/* 5. Explore Sibling Services — Pure White */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                More From GrapeC
              </p>
              <h2 className="mt-2 text-2xl font-bold text-plum sm:text-3xl">
                Explore our other practices
              </h2>
            </div>
            <Link href="/services" className="link-underline text-sm font-semibold text-purple">
              View all services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siblings.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group block border-b border-border pb-6 transition-colors hover:border-purple"
              >
                <span className="font-mono text-xs text-muted">{item.number}</span>
                <h3 className="mt-2 text-lg font-bold text-plum transition-colors group-hover:text-purple">
                  {item.shortTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {item.highlights.slice(0, 3).join(" · ")}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-purple">
                  <span>Explore</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Calm Deep Plum CTA Band */}
      <section className="bg-plum py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-green uppercase">
              Ready When You Are
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-white">
              Let&apos;s scope your {service.shortTitle.toLowerCase()} project clearly.
            </h2>
            <p className="prose-justify mt-3 text-sm leading-[1.7] text-lavender-deep/85 sm:text-base">
              Share your brief, reference links, or syllabus — we&apos;ll reply with honest
              pricing and realistic delivery timelines.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={GENERAL_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-purple px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-purple-hover"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <Link
              href="/support"
              className="inline-flex items-center rounded-md border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-green hover:text-green"
            >
              Open Inquiry Form
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
