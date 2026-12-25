import type { Metadata } from "next";
import Image from "next/image";
import { CareerApplicationForm } from "@/components/CareerApplicationForm";
import { HeroEntrance, HeroParallaxFrame, HeroStaggerItem } from "@/components/MotionPrimitives";
import { Reveal } from "@/components/Reveal";
import { CountUp, MaskedHeading } from "@/components/AnimatedText";
import { CAREER_PERKS, HIRING_STEPS } from "@/lib/data/company";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers at GrapeC — Join Our Digital Studio",
  description:
    "Explore open roles at GrapeC across Next.js web engineering, AI automation, 3D visualization, digital marketing & video editing, IoT mentorship, and IEEE technical writing.",
  alternates: { canonical: `${SITE.url}/careers/` },
  openGraph: {
    title: "Careers at GrapeC — Join Our Digital Studio",
    description:
      "Remote-friendly roles across Web, AI, 3D, Video Editing, Meta Ads, IoT & Technical Writing.",
    url: `${SITE.url}/careers/`,
    images: [{ url: "/images/about-team.webp", width: 1400, height: 933, alt: "Careers at GrapeC" }],
  },
};

export default function CareersPage() {
  return (
    <>
      <section className="overflow-hidden border-b border-border bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <HeroEntrance className="lg:col-span-7">
              <HeroStaggerItem>
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-green-dark uppercase">
                  <span className="h-2 w-2 rounded-full bg-green" />
                  <span>Careers</span>
                </p>
              </HeroStaggerItem>
              <HeroStaggerItem>
                <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-plum sm:text-5xl">
                  Build <span className="text-brand-shift">thoughtful digital work</span> with a
                  small, sharp team.
                </h1>
              </HeroStaggerItem>
              <HeroStaggerItem>
                <p className="prose-justify mt-5 text-base leading-[1.72] text-body sm:text-lg">
                  GrapeC is a growing digital service company looking for careful engineers,
                  automation builders, 3D artists, and academic mentors who take pride in clean
                  craft and reliable delivery.
                </p>
              </HeroStaggerItem>
              <HeroStaggerItem>
                <dl className="mt-9 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-6">
                  <div>
                    <dt className="text-xs text-muted">Open Roles</dt>
                    <dd className="mt-1 font-display text-xl font-bold text-plum">
                      <CountUp target={6} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Work Style</dt>
                    <dd className="mt-1 font-display text-xl font-bold text-plum">Remote</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Culture</dt>
                    <dd className="mt-1 font-display text-xl font-bold text-plum">Craft First</dd>
                  </div>
                </dl>
              </HeroStaggerItem>
            </HeroEntrance>

            <HeroParallaxFrame className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-border bg-neutral-soft shadow-[0_12px_34px_rgba(38,6,56,0.06)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src="/images/about-team.webp"
                    alt="GrapeC team members collaborating on engineering and design projects"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <p className="border-t border-border px-4 py-3 text-xs text-muted">
                  Flexible remote &amp; hybrid roles across engineering, AI, 3D &amp; research.
                </p>
              </div>
            </HeroParallaxFrame>
          </div>
        </div>
      </section>

      {/* Perks & Hiring Steps */}
      <section className="border-b border-border bg-neutral-soft py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-purple uppercase">
                Why Build Here
              </p>
              <MaskedHeading className="mt-2 text-2xl font-bold tracking-tight text-plum sm:text-3xl">
                A calm studio built for serious craft.
              </MaskedHeading>
            </div>
            <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CAREER_PERKS.map((perk) => (
                <div key={perk.title} className="rounded-xl border border-border bg-white p-5 sm:p-6">
                  <span className="inline-block h-1.5 w-6 rounded-full bg-green" />
                  <h3 className="mt-3 text-base font-bold text-plum">{perk.title}</h3>
                  <p className="prose-justify mt-1.5 text-sm leading-[1.68] text-body">
                    {perk.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-14 border-t border-border pt-12">
              <p className="text-xs font-semibold tracking-[0.14em] text-green-dark uppercase">
                Simple Hiring Flow
              </p>
              <div className="mt-6 grid gap-8 md:grid-cols-3">
                {HIRING_STEPS.map((h) => (
                  <div key={h.step} className="border-t-2 border-border pt-4">
                    <span className="font-mono text-xs font-semibold text-purple">{h.step}</span>
                    <h3 className="mt-2 text-base font-bold text-plum">{h.title}</h3>
                    <p className="prose-justify mt-1.5 text-sm leading-[1.68] text-body">
                      {h.detail}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-sm text-body">
                Prefer emailing your resume or portfolio directly? Reach our hiring team at{" "}
                <a
                  href={`mailto:${SITE.hrEmail}`}
                  className="font-semibold text-purple underline-offset-4 hover:underline"
                >
                  {SITE.hrEmail}
                </a>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CareerApplicationForm />
    </>
  );
}
