import Image from "next/image";
import { FileText, Mail } from "lucide-react";
import { profile, socials } from "@/data/profile";
import portrait from "../../public/images/abdullah-al-jubayer.jpg";
import { ExternalLink } from "./external-link";

export function Hero() {
  const primarySocials = socials.filter((s) => s.label === "GitHub" || s.label === "LinkedIn");

  return (
    <section className="grid items-center gap-10 pt-14 pb-16 sm:pt-20 sm:pb-20 md:grid-cols-[1fr_15rem] md:gap-14">
      <div className="order-2 md:order-1">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-ink-soft">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/50 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-600" />
          </span>
          {profile.available}
        </p>

        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-lg text-ink-soft sm:text-xl">
          {profile.role} <span className="text-muted">·</span> {profile.tagline}
        </p>

        <p className="mt-6 max-w-xl leading-relaxed text-ink-soft text-pretty">
          {profile.summary[0]}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent"
          >
            <Mail aria-hidden className="size-4" />
            Get in touch
          </a>
          {/* Resume download is turned off until the final CV PDF is ready. */}
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink/25"
          >
            <FileText aria-hidden className="size-4" />
            Resume
          </button>
          <div className="ml-1 flex items-center gap-4 text-sm text-ink-soft">
            {primarySocials.map((s) => (
              <ExternalLink key={s.label} href={s.href} className="link">
                {s.label}
              </ExternalLink>
            ))}
          </div>
        </div>
      </div>

      <div className="order-1 md:order-2">
        <Image
          src={portrait}
          alt="Portrait of Abdullah Al Jubayer"
          priority
          placeholder="blur"
          sizes="(min-width: 768px) 15rem, 10rem"
          className="aspect-[4/5] w-40 rounded-2xl border border-line object-cover md:w-60"
        />
      </div>
    </section>
  );
}
