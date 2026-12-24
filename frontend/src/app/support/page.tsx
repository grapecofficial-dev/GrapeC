import type { Metadata } from "next";
import Image from "next/image";
import { SupportCenter } from "@/components/SupportCenter";
import { JsonLd } from "@/components/JsonLd";
import { HeroEntrance, HeroParallaxFrame, HeroStaggerItem } from "@/components/MotionPrimitives";
import { SITE } from "@/lib/site";
import { FAQS } from "@/lib/data/company";

export const metadata: Metadata = {
  title: "Support, Contact & FAQ",
  description:
    "Contact GrapeC on WhatsApp or submit a tracked inquiry ticket for website development, AI automation, 3D design, digital marketing, or college project support.",
  alternates: { canonical: `${SITE.url}/support/` },
  openGraph: {
    title: "Support, Contact & FAQ | GrapeC",
    description:
      "Direct WhatsApp support, tracked inquiry tickets, and answers across all 5 GrapeC practices.",
    url: `${SITE.url}/support/`,
    images: [{ url: "/images/service-ai.webp", width: 1200, height: 800, alt: "GrapeC Support" }],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer,
    },
  })),
};

export default function SupportPage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <section className="overflow-hidden border-b border-border bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <HeroEntrance className="lg:col-span-7">
              <HeroStaggerItem>
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-green-dark uppercase">
                  <span className="h-2 w-2 rounded-full bg-green" />
                  <span>Help &amp; Inquiries</span>
                </p>
              </HeroStaggerItem>
              <HeroStaggerItem>
                <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-plum sm:text-5xl">
                  How can <span className="text-brand-shift">GrapeC</span> help you today?
                </h1>
              </HeroStaggerItem>
              <HeroStaggerItem>
                <p className="prose-justify mt-4 max-w-2xl text-base leading-[1.72] text-body sm:text-lg">
                  Reach our team directly on WhatsApp, submit a tracked inquiry or support
                  ticket, or browse answers to common questions below.
                </p>
              </HeroStaggerItem>
            </HeroEntrance>

            <HeroParallaxFrame className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-border bg-neutral-soft shadow-[0_12px_34px_rgba(38,6,56,0.06)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src="/images/service-ai.webp"
                    alt="GrapeC engineers responding to client support and project architecture briefs"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <p className="border-t border-border px-4 py-3 text-xs text-muted">
                  Direct human support · {SITE.hours}
                </p>
              </div>
            </HeroParallaxFrame>
          </div>
        </div>
      </section>

      <SupportCenter />
    </>
  );
}
