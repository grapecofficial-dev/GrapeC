import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-white py-28 sm:py-36">
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <p className="font-mono text-xs font-medium tracking-[0.2em] text-green-dark uppercase">
          Error 404
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-plum sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-body">
          The page you are looking for may have been moved or does not exist. Head back to
          GrapeC to explore our services.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="lq dark inline-flex min-h-[46px] items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className="lq inline-flex min-h-[46px] items-center rounded-md px-6 py-3 text-sm font-semibold"
          >
            <span>Explore Services</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
