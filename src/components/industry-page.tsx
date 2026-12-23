import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { CircleArrow } from "@/components/circle-arrow";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd } from "@/lib/structured-data";

// Building blocks for the industry pages (defense, medical, consumer
// electronics), in the look of /capabilities/cnc: dark photo hero, certification
// strip, figures band, cards on grey, dark boxes on white and a red closing banner.

const QUOTE_LABEL = "Request A Quote";
const CONTACT_LABEL = "Talk to an Azoth Expert";

/**
 * Dark hero with the photo filling the right half, edge to edge.
 * `photo: "fade"` melts the photo's left edge into the dark background.
 * `photo: "plain"` shows the photo as it is, with a clean edge.
 * `photo: "white"` is for a product shot on white: the photo keeps its own white
 * half and is never cropped.
 */
export function IndustryHero({
  name,
  title,
  text,
  image,
  photo = "fade",
  imagePosition = "object-center",
}: {
  name: string;
  title: string;
  text: string;
  image: { src: string; alt: string; width: number; height: number };
  photo?: "fade" | "plain" | "white";
  imagePosition?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <JsonLd data={breadcrumbJsonLd([{ label: "Home", href: "/" }, { label: name }])} />
      <div className="container-az lg:flex lg:min-h-[34rem] lg:items-center">
        <div className="py-12 lg:w-1/2 lg:py-16 lg:pr-6 xl:pr-14">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm font-semibold uppercase tracking-wider">
              <li className="flex items-center gap-2 text-white/60">
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
                <span aria-hidden>/</span>
              </li>
              <li aria-current="page" className="text-brand">
                {name}
              </li>
            </ol>
          </nav>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] sm:text-5xl">{title}</h1>
          <p className="mt-6 max-w-xl leading-relaxed text-white/70">{text}</p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2.5 rounded-md bg-brand px-7 py-3.5 lg:whitespace-nowrap lg:px-5 xl:px-7 font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              {QUOTE_LABEL}
              <CircleArrow tone="onRed" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 rounded-md border border-white/25 px-7 py-3.5 lg:whitespace-nowrap lg:px-5 xl:px-7 font-semibold text-white transition-colors hover:bg-white/10"
            >
              {CONTACT_LABEL}
            </Link>
          </div>
        </div>
      </div>
      {/* Under the text on phones and tablets, the right half on desktop. */}
      <div
        className={`relative lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:w-1/2 ${
          photo === "white" ? "bg-white" : ""
        }`}
      >
        {/* Lighten (fade only): anything darker than the page's near-black takes its color, so
            a photo shot on black has no visible edge. */}
        <Image
          {...image}
          alt={image.alt}
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 1023px) 100vw, 50vw"
          className={`h-auto w-full lg:h-full ${
            photo === "white"
              ? "lg:object-contain lg:p-6"
              : `lg:object-cover ${photo === "fade" ? "lg:mix-blend-lighten" : ""} ${imagePosition}`
          }`}
        />
        {photo === "fade" && (
          <div
            aria-hidden
            className="absolute -inset-px bg-gradient-to-b from-ink to-transparent to-25% lg:bg-gradient-to-r lg:to-45%"
          />
        )}
      </div>
    </section>
  );
}

// Same certifications as the strip on /capabilities/cnc.
const certs = ["ISO 9001", "ISO 13485", "ITAR Registered", "Made in USA", "CMMC Lvl 2"];

export function CertStrip() {
  return (
    <section className="border-t border-white/10 bg-ink">
      <ul className="container-az flex flex-wrap items-center justify-center gap-x-10 gap-y-4 py-6">
        {certs.map((cert) => (
          <li key={cert} className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full ring-1 ring-white/20">
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-brand" aria-hidden>
                <path
                  d="M5 12.5l4 4 10-10"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-sm font-semibold text-white/80">{cert}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Dark band of headline figures. */
export function FactBanner({
  title,
  facts,
}: {
  title: string;
  facts: { value: string; caption: string }[];
}) {
  return (
    <section className="bg-ink py-14 text-white">
      <div className="container-az">
        <h2 className="text-xl font-extrabold sm:text-2xl">{title}</h2>
        <dl
          className={`mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 ${
            facts.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
          }`}
        >
          {facts.map((fact) => (
            <div key={fact.caption} className="flex flex-col border-l-2 border-brand pl-5">
              <dt className="order-2 mt-2 text-sm leading-snug text-white/60">{fact.caption}</dt>
              <dd className="text-2xl font-extrabold leading-tight xl:text-3xl">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Red strip with a short inline list. */
export function ListStrip({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="bg-brand py-10 text-white">
      <div className="container-az flex flex-col gap-4 sm:flex-row sm:items-baseline sm:gap-10">
        <h2 className="shrink-0 text-xl font-extrabold sm:text-2xl">{title}</h2>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-2 font-medium">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export type TextItem = { title: string; body: string };

/** White cards on grey. Five cards sit three over two, so no gap is left. */
export function CapabilityCards({
  title,
  intro,
  items,
}: {
  title: string;
  intro?: string;
  items: TextItem[];
}) {
  const five = items.length === 5;
  return (
    <section className="bg-surface py-20">
      <div className="container-az">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">{title}</h2>
          {intro && <p className="mt-4 leading-relaxed text-muted-soft">{intro}</p>}
        </div>
        <ul className={`mt-10 grid gap-5 sm:grid-cols-2 ${five ? "lg:grid-cols-6" : "lg:grid-cols-3"}`}>
          {items.map((item, i) => (
            <li
              key={item.title}
              className={`rounded-2xl border border-hairline bg-white p-7 shadow-md ${
                five ? `${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === 4 ? "sm:col-span-2" : ""}` : ""
              }`}
            >
              <h3 className="text-lg font-bold leading-snug text-ink xl:text-xl">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-soft">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Dark rounded box with a part on one side. Use light-colored cutouts only. */
export function DarkBox({
  title,
  image,
  flip = false,
  children,
}: {
  title: string;
  image: { src: string; alt: string; width: number; height: number };
  // Puts the part on the right on desktop.
  flip?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="grid items-center gap-8 rounded-3xl bg-[#26262e] px-6 py-8 text-white sm:px-12 sm:py-10 lg:min-h-[22rem] lg:grid-cols-2 lg:gap-14 lg:px-14">
      <Image
        {...image}
          alt={image.alt}
        className={`mx-auto max-h-72 w-auto max-w-full object-contain drop-shadow-2xl lg:-my-4 lg:max-h-96 ${
          flip ? "lg:order-2" : ""
        }`}
        sizes="(max-width: 1023px) 90vw, 40vw"
      />
      <div>
        <h2 className="text-3xl font-extrabold sm:text-4xl">{title}</h2>
        {children}
      </div>
    </div>
  );
}

/** Red-dot list. `tone` is the background it sits on. */
export function DotList({
  items,
  tone,
  className = "",
}: {
  items: string[];
  tone: "dark" | "light";
  className?: string;
}) {
  return (
    <ul className={`grid gap-x-8 gap-y-3 ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className={`flex items-start gap-3 leading-relaxed ${
            tone === "dark" ? "text-white/70" : "text-muted-soft"
          }`}
        >
          <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Red closing banner. Both lines of copy are from /capabilities/cnc. */
export function CtaBanner() {
  return (
    <section className="bg-brand py-10 text-white">
      <div className="container-az flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-xl font-extrabold sm:text-2xl">
            Bring Us the Parts Others Say Are Too Complex
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/85">
            Ready to manufacture your next component?
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-4 sm:flex-row">
          <Link
            href="/quote"
            className="inline-flex items-center justify-center gap-2.5 rounded-md bg-white px-6 py-3 font-semibold text-ink transition-colors hover:bg-white/90"
          >
            {QUOTE_LABEL}
            <CircleArrow tone="solid" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2.5 rounded-md border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
          >
            {CONTACT_LABEL}
          </Link>
        </div>
      </div>
    </section>
  );
}
