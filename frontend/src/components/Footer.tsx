import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Clock } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { GENERAL_WHATSAPP_URL, NAV_SERVICES, SITE } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-plum text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="GrapeC Home" className="inline-block">
              <BrandLogo variant="dark" showTagline idPrefix="ftrlogo" />
            </Link>
            <p className="prose-justify mt-5 max-w-sm text-sm leading-[1.7] text-lavender-deep/80">
              A digital service studio crafting fast, accessible websites, practical AI
              automations, photorealistic 3D visuals, digital marketing &amp; video editing,
              and academic projects with IEEE-ready documentation.
            </p>
            <div className="mt-6 flex items-center gap-2 text-xs font-medium text-green">
              <span className="h-2 w-2 rounded-full bg-green" />
              <span>Available for new projects</span>
            </div>
          </div>

          {/* Services links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-lavender-deep/65 uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link
                  href="/services"
                  className="text-white/90 transition-colors hover:text-green"
                >
                  All Services Overview
                </Link>
              </li>
              {NAV_SERVICES.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.href}
                    className="text-white/85 transition-colors hover:text-green"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-lavender-deep/65 uppercase">
              Company
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link href="/" className="text-white/85 transition-colors hover:text-green">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/85 transition-colors hover:text-green">
                  About GrapeC
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-white/85 transition-colors hover:text-green">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/enquiry" className="text-white/85 transition-colors hover:text-green">
                  Enquiry Form
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-white/85 transition-colors hover:text-green">
                  Support &amp; FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-lavender-deep/65 uppercase">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/85">
              <li>
                <a
                  href={GENERAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-green"
                >
                  <MessageCircle className="h-4 w-4 text-green" />
                  <span>{SITE.whatsappDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-green"
                >
                  <Mail className="h-4 w-4 text-green" />
                  <span>{SITE.email}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-lavender-deep/75">
                <Clock className="h-4 w-4 shrink-0 text-green/85" />
                <span>{SITE.hours}</span>
              </li>
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-lavender-deep/65">
              Transparent estimates tailored to your brief. Reach GrapeC directly on
              WhatsApp for the fastest quote.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-7 text-xs text-lavender-deep/65 sm:flex-row sm:items-center">
          <p>&copy; {year} {SITE.name}. All rights reserved.</p>
          <p>{SITE.location}</p>
        </div>
      </div>
    </footer>
  );
}
