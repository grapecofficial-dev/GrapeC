import type { Metadata } from "next";
import Link from "next/link";
import { Check, Clock, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { HeroEntrance, HeroStaggerItem } from "@/components/MotionPrimitives";
import { GENERAL_WHATSAPP_URL, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Enquiry Form — Request a Quote Across All Services",
  description:
    "Submit a detailed enquiry for GrapeC Web Development, AI Automation & Chatbots, 3D Design, College Projects & IEEE Reports, or Digital Marketing. Fast WhatsApp and email response.",
  alternates: { canonical: `${SITE.url}/enquiry/` },
  openGraph: {
    title: "Enquiry Form — Request a Quote | GrapeC",
    description:
      "Choose your domain, share requirements, and get an honest timeline and quote from GrapeC.",
    url: `${SITE.url}/enquiry/`,
    images: [{ url: "/brand/grapec-logo.webp", width: 1080, height: 1200, alt: "GrapeC Enquiry" }],
  },
};

export default function EnquiryPage() {
  return (
    <>
      <section className="border-b border-border bg-white py-12 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <HeroEntrance className="max-w-3xl">
            <HeroStaggerItem>
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-green-dark uppercase">
                <span className="h-2 w-2 rounded-full bg-green" />
                <span>Start an Enquiry</span>
              </p>
            </HeroStaggerItem>
            <HeroStaggerItem>
              <h1 className="mt-4 text-[2rem] font-bold leading-[1.12] tracking-tight text-plum sm:text-5xl">
                Tell us what you need — get a{" "}
                <span className="text-brand-shift">clear quote &amp; plan.</span>
              </h1>
            </HeroStaggerItem>
            <HeroStaggerItem>
              <p className="prose-justify mt-4 text-[15px] leading-[1.72] text-body sm:text-lg">
                Select your enquiry domain below across Web Development, AI Automation, 3D
                Design, College Projects &amp; IEEE Reports, or Digital Marketing. Submit for a
                tracked ticket ID or send directly via WhatsApp.
              </p>
            </HeroStaggerItem>
          </HeroEntrance>
        </div>
      </section>

      <section className="bg-lavender/55 py-12 sm:py-18">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <EnquiryForm />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-border bg-white p-6">
              <h2 className="text-lg font-bold text-plum">What happens next?</h2>
              <ul className="mt-4 space-y-3 text-sm text-body">
                {[
                  "Your brief goes directly to the specialist for your selected domain",
                  "You receive a trackable reference ID (e.g. GC-26-A1B2C3)",
                  "We reply with honest pricing, timeline, and recommended scope",
                  "Zero obligation — ask as many questions as you need",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-dark" strokeWidth={2.5} />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-plum p-6 text-white">
              <span className="inline-block h-1 w-8 bg-green" />
              <h3 className="mt-4 text-xl font-bold text-white">Prefer a quick chat?</h3>
              <p className="mt-2 text-sm leading-relaxed text-lavender-deep/85">
                Message GrapeC directly on WhatsApp for fast quotes, voice notes, or sharing
                reference screenshots.
              </p>
              <a
                href={GENERAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-purple px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-purple-hover"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{SITE.whatsappDisplay}</span>
              </a>
              <div className="mt-5 space-y-2 border-t border-white/15 pt-4 text-xs text-lavender-deep/80">
                <p className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-green" />
                  <span>{SITE.email}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-green" />
                  <span>{SITE.hours}</span>
                </p>
                <p className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-green" />
                  <span>Your details stay private &amp; confidential</span>
                </p>
              </div>
            </div>

            <p className="text-center text-xs text-muted">
              Already submitted an enquiry?{" "}
              <Link href="/support" className="font-semibold text-purple hover:underline">
                Track your ticket →
              </Link>
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
