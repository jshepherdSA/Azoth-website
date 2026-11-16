import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { PageBanner } from "@/components/page-banner";
import { CircleArrow } from "@/components/circle-arrow";
import { IndustriesSection } from "@/components/industries-section";
import { IndustriesCarousel } from "@/components/industries-carousel";
import { CountUp } from "@/components/count-up";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Azoth's on-demand additive manufacturing serves automotive, medical, defense, and consumer electronics, small, complex, high-quality parts produced without high inventory.",
};

const stats = [
  { target: 1, suffix: "M+", label: "Parts Shipped" },
  { target: 500, suffix: "+", label: "Clients Served" },
];

// The blisk is a cutout on a transparent background, so it is shown whole
// (`fit: "contain"`) instead of cropped to fill the square like the photos.
const heroSlides: { src: string; alt: string; fit?: "contain" }[] = [
  { src: "/images/automotive-ig1.png", alt: "Rolls-Royce burl wood dashboard and key" },
  { src: "/images/design2.jpg", alt: "Sectioned metal 3D-printed parts with internal channels" },
  { src: "/images/watch-6.png", alt: "Watch with a custom 3D-printed metal case" },
  { src: "/images/defense-blisk.png", alt: "Machined metal blisk", fit: "contain" },
];

const capabilities: { label: string; image: string; href: string }[] = [
  { label: "Binder Jetting", image: "/images/binder-jetting-industrial-automation-machining-close-up.png", href: "/capabilities/binder-jetting" },
  { label: "LMM", image: "/images/holding-chip-incus.png", href: "/capabilities/lithography-metal-manufacturing" },
  // Made from Polymers/Azoth-medical-robotic housing[91].JPG, with the part turned 90 degrees to lie flat.
  { label: "Polymer Printing", image: "/images/polymer-medical-robotic-housing-landscape.jpg", href: "/capabilities/polymer-printing" },
  { label: "Finishing", image: "/images/post-processing.png", href: "/capabilities/post-processing" },
];

// Quality is shown as the light ISO-seal card (matching the Capabilities page)
// rather than a photo card.
const quality = {
  title: "Quality",
  href: "/capabilities/quality",
  blurb:
    "ISO 9001:2015 and ISO 13485:2016 certified quality systems, with full traceability and PPAP documentation.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageBanner title="Industries" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]} />

      {/* Intro */}
      <section className="bg-white py-20">
        <div className="container-az grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Built For Production</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
              On-Demand Manufacturing for Every Industry
            </h2>
            <p className="mt-4 leading-relaxed text-muted-soft">
              Azoth&apos;s disruptive on-demand additive (3D) manufacturing technology has been
              utilized in a wide range of industries that desire small, complex, and quality parts.
              Our technology gives manufacturers the design freedom to produce innovative,
              high-quality, lightweight, customizable parts on demand, without the need to carry high
              levels of inventory.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-5">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-hairline bg-surface px-6 py-8 text-center sm:py-10"
                >
                  <CountUp
                    target={stat.target}
                    suffix={stat.suffix}
                    className="block text-5xl font-extrabold leading-none text-brand sm:text-6xl lg:text-7xl"
                  />
                  <div className="mt-3 text-sm font-semibold uppercase tracking-wide text-ink-soft sm:text-base">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            <Link
              href="/quote"
              className="mt-8 inline-flex items-center gap-2.5 rounded-md bg-brand px-7 py-3.5 font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Request A Quote
              <CircleArrow tone="onRed" />
            </Link>
          </div>
          <IndustriesCarousel slides={heroSlides} />
        </div>
      </section>

      {/* Industry tabs */}
      <IndustriesSection />

      {/* Our Capabilities */}
      <section className="bg-surface py-20">
        <div className="container-az">
          <div className="max-w-2xl">
            <Eyebrow>Our Capabilities</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
              One Partner, End-to-End
            </h2>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {capabilities.map((cap) => (
              <Link
                key={cap.label}
                href={cap.href}
                className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-ink ring-1 ring-hairline sm:w-[calc(50%-0.75rem)]"
              >
                <Image
                  src={cap.image}
                  alt={cap.label}
                  fill
                  className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-6">
                  <h3 className="text-xl font-bold text-white">{cap.label}</h3>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-colors group-hover:bg-brand-hover">
                    <svg viewBox="0 0 18 18" className="h-4 w-4" aria-hidden>
                      <path
                        d="M6.5 4 11.5 9 6.5 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}

            {/* Quality, light card variant (ISO seal), matching the Capabilities page */}
            <Link
              href={quality.href}
              className="group relative flex w-full flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl border border-hairline bg-white p-8 transition-shadow hover:shadow-lg sm:flex-row sm:items-center"
            >
              <div className="max-w-xl">
                <h3 className="text-xl font-bold text-ink sm:text-2xl">{quality.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-soft">{quality.blurb}</p>
                <span className="link-az mt-4 inline-flex items-center gap-2">
                  Learn More
                  <CircleArrow tone="solid" />
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-4">
                <Image
                  src="/images/iso-9001.png"
                  alt="ISO 9001:2015 Certified Company"
                  width={280}
                  height={280}
                  className="h-24 w-auto object-contain sm:h-28"
                />
                <Image
                  src="/images/iso-13485.png"
                  alt="ISO 13485:2016 Certified Company"
                  width={280}
                  height={280}
                  className="h-24 w-auto object-contain sm:h-28"
                />
                <Image
                  src="/images/cmmc-level-2.png"
                  alt="CMMC Level 2 Certified"
                  width={523}
                  height={505}
                  className="h-24 w-auto object-contain sm:h-28"
                />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
