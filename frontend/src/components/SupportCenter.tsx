"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  ChevronDown,
  Loader2,
  Mail,
  MessageCircle,
  Search,
  Clock,
} from "lucide-react";
import { FAQS, RESPONSE_SLAS } from "@/lib/data/company";
import { EDITORIAL_EASE } from "@/components/MotionPrimitives";
import { lookupTicket, submitInquiry, type TicketStatusResponse } from "@/lib/api";
import { GENERAL_WHATSAPP_URL, SITE } from "@/lib/site";

const CATEGORIES = ["All", ...Array.from(new Set(FAQS.map((f) => f.category)))];

export function SupportCenter() {
  // Inquiry form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Web Development");
  const [type, setType] = useState<"project" | "support">("project");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [createdTicket, setCreatedTicket] = useState<string | null>(null);

  // Ticket lookup state
  const [lookupId, setLookupId] = useState("");
  const [lookingUp, setLookingUp] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [ticketResult, setTicketResult] = useState<TicketStatusResponse | null>(null);

  // FAQ state
  const [faqCategory, setFaqCategory] = useState("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const visibleFaqs =
    faqCategory === "All" ? FAQS : FAQS.filter((f) => f.category === faqCategory);

  const handleInquiry = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);

    try {
      const res = await submitInquiry({
        name,
        email,
        phone,
        service,
        subject,
        message,
        type,
        website,
      });
      setCreatedTicket(res.ticketId);
      setLookupId(res.ticketId);
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : "Unable to reach the GrapeC API right now. Please message us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookup = async (e: FormEvent) => {
    e.preventDefault();
    if (!lookupId.trim()) return;
    setLookupError(null);
    setTicketResult(null);
    setLookingUp(true);

    try {
      const data = await lookupTicket(lookupId);
      setTicketResult(data);
    } catch (err) {
      setLookupError(err instanceof Error ? err.message : "Ticket not found.");
    } finally {
      setLookingUp(false);
    }
  };

  return (
    <>
      {/* Direct Support Channels */}
      <section className="border-b border-border bg-lavender/60 py-14">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-3">
          <a
            href={GENERAL_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-border bg-white p-6 transition-colors hover:border-purple"
          >
            <MessageCircle className="h-5 w-5 text-green-dark" />
            <h2 className="mt-4 text-base font-bold text-plum group-hover:text-purple">
              WhatsApp Support
            </h2>
            <p className="mt-1 text-sm text-body">Fastest reply for quotes &amp; active work.</p>
            <p className="mt-3 font-mono text-xs font-semibold text-purple">
              {SITE.whatsappDisplay}
            </p>
          </a>

          <a
            href={`mailto:${SITE.email}`}
            className="group rounded-xl border border-border bg-white p-6 transition-colors hover:border-purple"
          >
            <Mail className="h-5 w-5 text-purple" />
            <h2 className="mt-4 text-base font-bold text-plum group-hover:text-purple">
              Email Us
            </h2>
            <p className="mt-1 text-sm text-body">Send documents, briefs, or college PDFs.</p>
            <p className="mt-3 font-mono text-xs font-semibold text-purple">{SITE.email}</p>
          </a>

          <div className="rounded-xl border border-border bg-white p-6">
            <Clock className="h-5 w-5 text-green-dark" />
            <h2 className="mt-4 text-base font-bold text-plum">Support Hours</h2>
            <p className="mt-1 text-sm text-body">Live responses for new &amp; ongoing projects.</p>
            <p className="mt-3 font-mono text-xs font-medium text-plum">{SITE.hours}</p>
          </div>
        </div>

        {/* Response Time Expectations */}
        <div className="mx-auto mt-6 max-w-7xl px-5 sm:px-8">
          <div className="grid gap-4 rounded-xl border border-border bg-white/80 p-5 sm:grid-cols-3 sm:p-6">
            {RESPONSE_SLAS.map((sla) => (
              <div key={sla.channel} className="sm:border-l sm:border-border sm:pl-5 first:sm:border-l-0 first:sm:pl-0">
                <p className="text-xs font-medium text-muted">{sla.channel}</p>
                <p className="mt-1 font-display text-lg font-bold text-plum">{sla.time}</p>
                <p className="mt-0.5 text-xs text-body">{sla.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Support Form + Ticket Tracker */}
      <section className="border-b border-border bg-white py-18 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-green-dark uppercase">
              Send a Request
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-plum">
              Project inquiry or support ticket
            </h2>
            <p className="prose-justify mt-3 text-sm leading-[1.7] text-body">
              Submit your question or brief below. You&apos;ll receive a unique ticket ID so
              you can check status anytime.
            </p>

            {createdTicket && (
              <div className="mt-6 rounded-xl border border-green/40 bg-green-tint p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-dark" />
                  <div>
                    <p className="text-sm font-bold text-plum">Request logged successfully</p>
                    <p className="mt-1 text-sm text-body">
                      Reference ID:{" "}
                      <span className="font-mono font-semibold text-plum">{createdTicket}</span>.
                      Use the tracker on this page anytime to view updates.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <form
              onSubmit={handleInquiry}
              className="mt-8 space-y-5 rounded-xl border border-border bg-neutral-soft/65 p-6 sm:p-8"
            >
              {formError && (
                <div
                  role="alert"
                  className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  {formError}
                </div>
              )}

              {/* Anti-bot honeypot field (hidden from real visitors) */}
              <div aria-hidden="true" className="hidden">
                <label htmlFor="sup-website">Website</label>
                <input
                  id="sup-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="flex gap-2">
                {(["project", "support"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setType(mode)}
                    className={`rounded-md px-4 py-2 text-xs font-semibold transition-colors ${
                      type === mode
                        ? "bg-plum text-white"
                        : "border border-border bg-white text-body hover:text-plum"
                    }`}
                  >
                    {mode === "project" ? "New Project Quote" : "Existing Client Support"}
                  </button>
                ))}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="sup-name" className="block text-sm font-semibold text-plum">
                    Full Name *
                  </label>
                  <input
                    id="sup-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-plum placeholder:text-muted/60 focus:border-purple focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="sup-email" className="block text-sm font-semibold text-plum">
                    Email *
                  </label>
                  <input
                    id="sup-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-plum placeholder:text-muted/60 focus:border-purple focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="sup-phone" className="block text-sm font-semibold text-plum">
                    WhatsApp / Phone
                  </label>
                  <input
                    id="sup-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 ..."
                    className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-plum placeholder:text-muted/60 focus:border-purple focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="sup-service" className="block text-sm font-semibold text-plum">
                    Service Area
                  </label>
                  <select
                    id="sup-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-plum focus:border-purple focus:outline-none"
                  >
                    <option>Web Development</option>
                    <option>AI Automation &amp; Chatbots</option>
                    <option>3D Design &amp; Visualization</option>
                    <option>College Projects &amp; Reports</option>
                    <option>Digital Marketing &amp; Video Editing</option>
                    <option>Billing &amp; General Support</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="sup-subject" className="block text-sm font-semibold text-plum">
                  Subject
                </label>
                <input
                  id="sup-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Short summary (e.g., Business website redesign)"
                  className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-plum placeholder:text-muted/60 focus:border-purple focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="sup-message" className="block text-sm font-semibold text-plum">
                  Details *
                </label>
                <textarea
                  id="sup-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your goals, deadline, links, or issue in a few sentences..."
                  className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-plum placeholder:text-muted/60 focus:border-purple focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-purple px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-purple-hover disabled:opacity-65"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>{submitting ? "Sending..." : "Submit Request"}</span>
              </button>
            </form>
          </div>

          {/* Ticket Lookup Panel */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-border bg-lavender/65 p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-purple uppercase">
                Live Status
              </p>
              <h2 className="mt-2 text-2xl font-bold text-plum">Track a ticket</h2>
              <p className="mt-2 text-sm leading-relaxed text-body">
                Enter the reference ID returned after submitting your inquiry (e.g.{" "}
                <span className="font-mono text-xs text-plum">GC-26-A1B2C3</span>).
              </p>

              <form onSubmit={handleLookup} className="mt-5 flex gap-2">
                <input
                  type="text"
                  value={lookupId}
                  onChange={(e) => setLookupId(e.target.value)}
                  placeholder="GC-26-XXXXXX"
                  aria-label="Ticket reference ID"
                  className="min-w-0 flex-1 rounded-md border border-border bg-white px-3.5 py-2.5 font-mono text-sm uppercase text-plum placeholder:normal-case placeholder:text-muted/60 focus:border-purple focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={lookingUp}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-plum px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-purple disabled:opacity-65"
                >
                  {lookingUp ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Search className="h-4 w-4" />
                  )}
                  <span>Check</span>
                </button>
              </form>

              {lookupError && (
                <p className="mt-4 rounded-md border border-red-200 bg-white px-3.5 py-2.5 text-xs text-red-700">
                  {lookupError}
                </p>
              )}

              {ticketResult && (
                <div className="mt-5 rounded-lg border border-border bg-white p-4 text-sm">
                  <div className="flex items-center justify-between gap-2 border-b border-border pb-2.5">
                    <span className="font-mono font-semibold text-plum">
                      {ticketResult.ticketId}
                    </span>
                    <span className="rounded-full bg-green-tint px-2.5 py-0.5 text-xs font-semibold text-green-dark">
                      {ticketResult.status}
                    </span>
                  </div>
                  <p className="mt-3 font-semibold text-plum">{ticketResult.subject}</p>
                  <p className="mt-1 text-xs text-muted">{ticketResult.service}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-body">
                    {ticketResult.statusNote}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 rounded-xl bg-plum p-6 text-white sm:p-8">
              <span className="inline-block h-1 w-8 bg-green" />
              <h3 className="mt-4 text-xl font-bold text-white">Need immediate help?</h3>
              <p className="mt-2 text-sm leading-relaxed text-lavender-deep/80">
                For urgent launch edits, college viva deadlines, or custom enterprise scoping,
                message our team directly on WhatsApp.
              </p>
              <a
                href={GENERAL_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-md bg-purple px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-purple-hover"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Open WhatsApp Chat</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Categorized FAQ */}
      <section className="bg-neutral-soft py-18 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.14em] text-purple uppercase">FAQ</p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-plum sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = faqCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFaqCategory(cat);
                    setOpenFaq(0);
                  }}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "text-white"
                      : "border border-border bg-white text-body hover:border-purple hover:text-purple"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeFaqPill"
                      className="absolute inset-0 rounded-full bg-purple"
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-10 divide-y divide-border overflow-hidden rounded-xl border border-border bg-white">
            {visibleFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-lavender/35"
                  >
                    <div>
                      <span className="block font-mono text-[11px] text-green-dark uppercase">
                        {faq.category}
                      </span>
                      <span className="mt-1 block text-base font-semibold text-plum">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-purple transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                        className="overflow-hidden border-t border-border/60 bg-lavender/20"
                      >
                        <div className="prose-justify px-6 py-4 text-sm leading-[1.72] text-body">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
