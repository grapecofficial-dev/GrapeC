"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, ArrowRight, Loader2, MapPin, Clock, Briefcase } from "lucide-react";
import { OPEN_ROLES } from "@/lib/data/company";
import { submitCareerApplication } from "@/lib/api";

export function CareerApplicationForm() {
  const [selectedRole, setSelectedRole] = useState(OPEN_ROLES[0].title);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [experience, setExperience] = useState("1–2 Years");
  const [note, setNote] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmationId, setConfirmationId] = useState<string | null>(null);

  const pickRole = (title: string) => {
    setSelectedRole(title);
    setConfirmationId(null);
    document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await submitCareerApplication({
        fullName,
        email,
        phone,
        role: selectedRole,
        portfolioUrl,
        experience,
        note,
        website,
      });
      setConfirmationId(res.applicationId);
      setFullName("");
      setEmail("");
      setPhone("");
      setPortfolioUrl("");
      setNote("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not submit your application. Make sure the GrapeC API server is running."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Open Roles List */}
      <section className="border-b border-border bg-lavender/60 py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-purple uppercase">
              Open Positions
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-plum sm:text-4xl">
              Current openings at GrapeC
            </h2>
          </div>

          <div className="mt-10 divide-y divide-border overflow-hidden rounded-xl border border-border bg-white">
            {OPEN_ROLES.map((role) => (
              <div
                key={role.id}
                className="flex flex-col justify-between gap-6 p-6 transition-colors hover:bg-neutral-soft/60 sm:p-8 lg:flex-row lg:items-center"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="rounded-full bg-lavender px-2.5 py-0.5 font-semibold text-purple">
                      {role.department}
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted">
                      <MapPin className="h-3.5 w-3.5" />
                      {role.location}
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted">
                      <Clock className="h-3.5 w-3.5" />
                      {role.type}
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted">
                      <Briefcase className="h-3.5 w-3.5" />
                      {role.experience}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-plum">{role.title}</h3>
                  <p className="prose-justify mt-2 text-sm leading-[1.68] text-body">{role.summary}</p>
                  <p className="mt-3 font-mono text-xs text-muted">
                    {role.skills.join(" · ")}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => pickRole(role.title)}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-plum/20 bg-white px-5 py-2.5 text-sm font-semibold text-plum transition-colors hover:border-purple hover:bg-purple hover:text-white"
                >
                  <span>Apply for Role</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply-form" className="scroll-mt-20 bg-white py-18 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-green-dark uppercase">
              Apply Now
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-plum">
              Send your profile to GrapeC
            </h2>
            <p className="prose-justify mt-3 text-sm leading-[1.7] text-body sm:text-base">
              Share your GitHub, portfolio, Behance/ArtStation, or LinkedIn link. We review
              every application directly — no automated black hole.
            </p>
          </div>

          {confirmationId ? (
            <div className="mt-10 rounded-xl border border-green/40 bg-green-tint p-7">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-green-dark" />
                <div>
                  <h3 className="text-lg font-bold text-plum">Application received</h3>
                  <p className="mt-1.5 text-sm text-body">
                    Thank you for applying to GrapeC. Your reference ID is{" "}
                    <span className="font-mono font-semibold text-plum">{confirmationId}</span>.
                    We&apos;ll reach out via email if your work aligns with an open project or role.
                  </p>
                  <button
                    type="button"
                    onClick={() => setConfirmationId(null)}
                    className="mt-4 text-sm font-semibold text-purple hover:underline"
                  >
                    Submit another application
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-10 space-y-6 rounded-xl border border-border bg-neutral-soft/65 p-6 sm:p-9"
            >
              {error && (
                <div
                  role="alert"
                  className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  {error}
                </div>
              )}

              {/* Anti-bot honeypot field (hidden from real visitors) */}
              <div aria-hidden="true" className="hidden">
                <label htmlFor="career-website">Website</label>
                <input
                  id="career-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="career-name" className="block text-sm font-semibold text-plum">
                    Full Name *
                  </label>
                  <input
                    id="career-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-plum placeholder:text-muted/60 focus:border-purple focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="career-email" className="block text-sm font-semibold text-plum">
                    Email Address *
                  </label>
                  <input
                    id="career-email"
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
                  <label htmlFor="career-role" className="block text-sm font-semibold text-plum">
                    Role *
                  </label>
                  <select
                    id="career-role"
                    required
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-plum focus:border-purple focus:outline-none"
                  >
                    {OPEN_ROLES.map((r) => (
                      <option key={r.id} value={r.title}>
                        {r.title}
                      </option>
                    ))}
                    <option value="General / Open Application">General / Open Application</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="career-exp" className="block text-sm font-semibold text-plum">
                    Experience Level
                  </label>
                  <select
                    id="career-exp"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-plum focus:border-purple focus:outline-none"
                  >
                    <option>Student / Fresher</option>
                    <option>0–1 Years</option>
                    <option>1–2 Years</option>
                    <option>2–4 Years</option>
                    <option>4+ Years</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="career-phone" className="block text-sm font-semibold text-plum">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="career-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-plum placeholder:text-muted/60 focus:border-purple focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="career-portfolio"
                    className="block text-sm font-semibold text-plum"
                  >
                    Portfolio / GitHub / LinkedIn URL
                  </label>
                  <input
                    id="career-portfolio"
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://"
                    className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-plum placeholder:text-muted/60 focus:border-purple focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="career-note" className="block text-sm font-semibold text-plum">
                  Short Note About Your Work
                </label>
                <textarea
                  id="career-note"
                  rows={4}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Share 1–2 projects you're proud of and what kind of work excites you."
                  className="mt-1.5 w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-plum placeholder:text-muted/60 focus:border-purple focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-purple px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-purple-hover disabled:opacity-65"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>{submitting ? "Submitting..." : "Submit Application"}</span>
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
