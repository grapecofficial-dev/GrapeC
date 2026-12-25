"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { submitInquiry } from "@/lib/api";
import { buildWhatsAppUrl } from "@/lib/site";

const DOMAIN_OPTIONS = [
  {
    value: "Web Development",
    description: "Business sites, e-commerce, SaaS, redesigns, SEO & hosting",
    subOptions: [
      "Basic Website (₹4,499 / $54)",
      "Business Website (₹14,999 / $179)",
      "Premium Website (₹34,999 / $419)",
      "Enterprise / Custom SaaS",
      "Website Redesign / Speed Optimization",
      "SEO, Hosting, Domain & SSL",
      "Not sure yet — suggest best plan",
    ],
  },
  {
    value: "AI Automation & Chatbots",
    description: "n8n workflows, WhatsApp bots, CRM sync, RAG & AI agents",
    subOptions: [
      "Starter Automation (₹5,499 / $66)",
      "Business Automation (₹24,999 / $299)",
      "Advanced AI System (₹54,999 / $659)",
      "Enterprise Automation / Local LLM",
      "WhatsApp Chatbot Setup",
      "Custom API / CRM Integration",
      "Not sure yet — suggest best plan",
    ],
  },
  {
    value: "3D Design & Visualization",
    description: "Architectural renders, product modeling, animation & VR/AR",
    subOptions: [
      "Basic 3D (₹4,999 / $60)",
      "Professional 3D (₹18,999 / $227)",
      "Premium 3D Suite (₹44,999 / $539)",
      "Enterprise 3D / Ongoing Retainer",
      "Architectural Exterior / Interior",
      "Product / Packaging 3D Model",
      "3D Animation / Walkthrough Video",
    ],
  },
  {
    value: "College Projects & Reports",
    description: "Software, IoT, hardware, AI/ML + PPT, DOCX, PDF & IEEE papers",
    subOptions: [
      "Software & Full Stack Project",
      "IoT & Smart Systems (ESP32 / Arduino)",
      "Hardware & Embedded Prototype",
      "AI, ML & Computer Vision Project",
      "PPT / Presentation & Viva Deck",
      "DOCX / Print-Ready PDF Report",
      "IEEE Double-Column Journal Paper",
      "Full Bundle (Project + Report + PPT/IEEE)",
    ],
  },
  {
    value: "Digital Marketing",
    description: "Video editing, Meta Ads running, post making & scheduling",
    subOptions: [
      "Starter Social (₹4,999 / $60/mo)",
      "Growth Pack (₹14,999 / $179/mo)",
      "Performance Suite (₹32,999 / $395/mo)",
      "Enterprise Growth Retainer",
      "Reels / Shorts / YouTube Video Editing",
      "Meta Ads Setup & Campaign Management",
      "Social Post Making & Scheduling",
    ],
  },
  {
    value: "General / Other",
    description: "Partnerships, multi-service bundles, or custom consulting",
    subOptions: [
      "Multi-Service Bundle (2+ domains)",
      "Partnership / Collaboration",
      "Consultation & Strategy Call",
      "Other Enquiry",
    ],
  },
] as const;

const BUDGET_OPTIONS = [
  "Under ₹5,000 / $60",
  "₹5,000 – ₹15,000 ($60 – $180)",
  "₹15,000 – ₹35,000 ($180 – $420)",
  "₹35,000 – ₹75,000 ($420 – $900)",
  "₹75,000+ / Enterprise",
  "Discuss after scope review",
];

const TIMELINE_OPTIONS = [
  "Urgent (within 3–7 days)",
  "1–2 Weeks",
  "2–4 Weeks",
  "1–2 Months",
  "Flexible / Ongoing Monthly",
];

export function EnquiryForm() {
  const [domain, setDomain] = useState<string>(DOMAIN_OPTIONS[0].value);
  const [subOption, setSubOption] = useState<string>(DOMAIN_OPTIONS[0].subOptions[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [referenceUrl, setReferenceUrl] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot anti-bot field

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ticketId, setTicketId] = useState<string | null>(null);

  const activeDomainObj = useMemo(
    () => DOMAIN_OPTIONS.find((d) => d.value === domain) || DOMAIN_OPTIONS[0],
    [domain]
  );

  const handleDomainChange = (nextDomain: string) => {
    setDomain(nextDomain);
    const match = DOMAIN_OPTIONS.find((d) => d.value === nextDomain);
    if (match) setSubOption(match.subOptions[0]);
  };

  const buildComposedMessage = () => {
    const parts = [
      `Domain: ${domain}`,
      `Requirement / Plan: ${subOption}`,
      `Budget Range: ${budget}`,
      `Expected Timeline: ${timeline}`,
    ];
    if (organization.trim()) parts.push(`Company / College: ${organization.trim()}`);
    if (referenceUrl.trim()) parts.push(`Reference Link: ${referenceUrl.trim()}`);
    parts.push("", `Details:\n${message.trim()}`);
    return parts.join("\n");
  };

  const whatsappPreviewUrl = buildWhatsAppUrl(
    `Hi GrapeC Team! 👋\n\nI'd like to submit an *Enquiry*.\n*Name:* ${name.trim() || "Visitor"}\n*Domain:* ${domain}\n*Selected Option:* ${subOption}\n*Budget:* ${budget}\n*Timeline:* ${timeline}${
      organization.trim() ? `\n*Company / College:* ${organization.trim()}` : ""
    }${phone.trim() ? `\n*Phone:* ${phone.trim()}` : ""}\n\n*Details:*\n${
      message.trim() || "Please share pricing and next steps."
    }`
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (referenceUrl.trim() && !/^https?:\/\//i.test(referenceUrl.trim())) {
      setError("Reference link must start with https:// or http://");
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitInquiry({
        name,
        email,
        phone,
        service: domain,
        plan: subOption,
        subject: `[${domain}] ${subOption} — ${name.trim()}`,
        message: buildComposedMessage(),
        type: "project",
        website,
      });
      setTicketId(res.ticketId);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not submit your enquiry right now. You can also send it directly on WhatsApp below."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (ticketId) {
    return (
      <div className="rounded-2xl border border-green/40 bg-green-tint p-7 sm:p-10">
        <div className="flex flex-col items-start gap-4 sm:flex-row">
          <CheckCircle2 className="h-8 w-8 shrink-0 text-green-dark" />
          <div>
            <h2 className="text-2xl font-bold text-plum">Enquiry submitted successfully!</h2>
            <p className="mt-2 text-sm leading-relaxed text-body sm:text-base">
              Thank you for reaching out to GrapeC regarding{" "}
              <strong className="text-plum">{domain}</strong> ({subOption}). Your tracking
              reference ID is:
            </p>
            <p className="mt-3 inline-block rounded-lg border border-border bg-white px-4 py-2 font-mono text-lg font-bold text-purple">
              {ticketId}
            </p>
            <p className="mt-3 text-sm text-body">
              Our team usually replies within <strong>2 hours</strong> on WhatsApp or 1 business
              day via email.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappPreviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-green-dark px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Also Ping on WhatsApp</span>
              </a>
              <Link
                href="/support"
                className="inline-flex min-h-[44px] items-center rounded-md border border-border bg-white px-5 py-2.5 text-sm font-semibold text-plum transition-colors hover:border-purple hover:text-purple"
              >
                Track Ticket Status
              </Link>
              <button
                type="button"
                onClick={() => {
                  setTicketId(null);
                  setMessage("");
                  setReferenceUrl("");
                }}
                className="inline-flex min-h-[44px] items-center px-3 text-sm font-semibold text-purple hover:underline"
              >
                Submit another enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-7 rounded-2xl border border-border bg-white p-5 shadow-[0_8px_30px_rgba(38,6,56,0.04)] sm:p-8 lg:p-10"
    >
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      {/* Anti-bot honeypot field */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="enq-website">Website</label>
        <input
          id="enq-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* Step 1: Select Domain (highlighted important field!) */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-sm font-bold text-plum">
            1. Which Domain Is Your Enquiry For? <span className="text-purple">*</span>
          </h3>
          <span className="rounded-full bg-green-tint px-2.5 py-0.5 text-[11px] font-semibold text-green-dark">
            Required
          </span>
        </div>
        <p className="mt-1 text-xs text-muted">
          Pick a domain below so the right GrapeC specialist reviews your brief.
        </p>

        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {DOMAIN_OPTIONS.map((item) => {
            const active = domain === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => handleDomainChange(item.value)}
                className={`rounded-xl border p-3.5 text-left transition-all ${
                  active
                    ? "border-purple bg-lavender/70 ring-1 ring-purple"
                    : "border-border bg-neutral-soft/50 hover:border-purple/45 hover:bg-white"
                }`}
              >
                <span className="flex items-center gap-2 text-sm font-bold text-plum">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      active ? "bg-green" : "bg-border"
                    }`}
                  />
                  <span>{item.value}</span>
                </span>
                <span className="mt-1 block text-[11.5px] leading-snug text-muted">
                  {item.description}
                </span>
              </button>
            );
          })}
        </div>

        {/* Accessible native select synced with domain cards */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="enq-domain" className="block text-xs font-semibold text-plum">
              Selected Domain
            </label>
            <select
              id="enq-domain"
              required
              value={domain}
              onChange={(e) => handleDomainChange(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm font-medium text-plum focus:border-purple focus:outline-none"
            >
              {DOMAIN_OPTIONS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.value}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="enq-sub" className="block text-xs font-semibold text-plum">
              Specific Service / Package
            </label>
            <select
              id="enq-sub"
              value={subOption}
              onChange={(e) => setSubOption(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-plum focus:border-purple focus:outline-none"
            >
              {activeDomainObj.subOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="h-px bg-border" />

      {/* Step 2: Your Contact Details */}
      <div>
        <h3 className="text-sm font-bold text-plum">2. Your Contact Details</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="enq-name" className="block text-xs font-semibold text-plum">
              Full Name <span className="text-purple">*</span>
            </label>
            <input
              id="enq-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="mt-1.5 w-full rounded-md border border-border bg-neutral-soft/40 px-3.5 py-2.5 text-sm text-plum placeholder:text-muted/60 focus:border-purple focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="enq-email" className="block text-xs font-semibold text-plum">
              Email Address <span className="text-purple">*</span>
            </label>
            <input
              id="enq-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-md border border-border bg-neutral-soft/40 px-3.5 py-2.5 text-sm text-plum placeholder:text-muted/60 focus:border-purple focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="enq-phone" className="block text-xs font-semibold text-plum">
              WhatsApp / Phone Number <span className="text-purple">*</span>
            </label>
            <input
              id="enq-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="mt-1.5 w-full rounded-md border border-border bg-neutral-soft/40 px-3.5 py-2.5 text-sm text-plum placeholder:text-muted/60 focus:border-purple focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="enq-org" className="block text-xs font-semibold text-plum">
              Company / Brand / College (Optional)
            </label>
            <input
              id="enq-org"
              type="text"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="Your company or college name"
              className="mt-1.5 w-full rounded-md border border-border bg-neutral-soft/40 px-3.5 py-2.5 text-sm text-plum placeholder:text-muted/60 focus:border-purple focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="h-px bg-border" />

      {/* Step 3: Scope, Budget & Timeline */}
      <div>
        <h3 className="text-sm font-bold text-plum">3. Scope, Budget &amp; Requirements</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="enq-budget" className="block text-xs font-semibold text-plum">
              Estimated Budget
            </label>
            <select
              id="enq-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-plum focus:border-purple focus:outline-none"
            >
              {BUDGET_OPTIONS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="enq-timeline" className="block text-xs font-semibold text-plum">
              Expected Timeline
            </label>
            <select
              id="enq-timeline"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-plum focus:border-purple focus:outline-none"
            >
              {TIMELINE_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor="enq-ref" className="block text-xs font-semibold text-plum">
            Reference Website / Drive / Syllabus Link (Optional)
          </label>
          <input
            id="enq-ref"
            type="url"
            value={referenceUrl}
            onChange={(e) => setReferenceUrl(e.target.value)}
            placeholder="https://"
            className="mt-1.5 w-full rounded-md border border-border bg-neutral-soft/40 px-3.5 py-2.5 text-sm text-plum placeholder:text-muted/60 focus:border-purple focus:bg-white focus:outline-none"
          />
        </div>

        <div className="mt-4">
          <label htmlFor="enq-message" className="block text-xs font-semibold text-plum">
            Tell Us About Your Enquiry <span className="text-purple">*</span>
          </label>
          <textarea
            id="enq-message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your goals, required features, video/post count, 3D scene details, or college project abstract..."
            className="mt-1.5 w-full rounded-md border border-border bg-neutral-soft/40 px-3.5 py-2.5 text-sm text-plum placeholder:text-muted/60 focus:border-purple focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Actions: Submit tracked ticket OR send directly on WhatsApp */}
      <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-md bg-purple px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-px hover:bg-purple-hover disabled:opacity-65 sm:flex-none"
        >
          {submitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
          <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
        </button>

        <a
          href={whatsappPreviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-md border border-green-dark/30 bg-green-tint px-6 py-3 text-sm font-semibold text-green-dark transition-colors hover:bg-green hover:text-white sm:flex-none"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Send via WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
