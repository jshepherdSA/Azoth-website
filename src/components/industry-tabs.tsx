"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CircleArrow } from "./circle-arrow";

type Industry = {
  key: string;
  label: string;
  body: string;
  href: string;
  image: string;
  // "cover" = photographic image, cropped to fill (gets a ring outline);
  // "contain" = white-background product shot, floats on the white section.
  fit: "cover" | "contain";
};

const industries: Industry[] = [
  // Tab order; the first one is shown by default.
  {
    key: "defense",
    label: "Defense",
    body: "Azoth partners with defense and national security manufacturers to produce mission-critical components through secure, U.S.-based additive manufacturing, combining ITAR-compliant processes, advanced materials, and rapid production capabilities for demanding applications.",
    href: "/industries/defense-industry",
    image: "/images/defense-new-1.png",
    fit: "contain",
  },
  {
    key: "medical",
    label: "Medical",
    body: "Azoth supports leading medical device manufacturers with production-scale metal additive manufacturing, delivering precision-engineered components backed by ISO 13485-certified quality systems, validated materials, and full traceability from prototyping through serial production.",
    href: "/industries/medical",
    image: "/images/medical-27.png",
    fit: "contain",
  },
  {
    key: "consumer-electronics",
    label: "Consumer Electronics",
    body: "Azoth enables consumer electronics companies to accelerate product development and production through advanced metal additive manufacturing, delivering complex, miniaturized components with high precision, rapid iteration, and scalable manufacturing flexibility.",
    href: "/industries/consumer-electronics",
    image: "/images/oakley-hstn-flipped.png",
    fit: "contain",
  },
  {
    key: "automotive",
    label: "Automotive",
    body: "Azoth is seamlessly incorporated with over 15 Tier-One Automotive Suppliers and Original Equipment Manufacturers (OEMs), boasting a portfolio of over 50 distinctive components currently in serial production, each accompanied by robust levels three and four Production Part Approval Process (PPAP) documentation.",
    href: "/industries/automotive",
    image: "/images/automotive-feature.jpg",
    fit: "cover",
  },
];

export function IndustryTabs() {
  const [active, setActive] = useState(industries[0].key);
  const current = industries.find((i) => i.key === active) ?? industries[0];

  return (
    <div className="mt-10">
      {/* Tab list */}
      <div className="flex flex-wrap justify-center gap-2 border-b border-black/10">
        {industries.map((industry) => (
          <button
            key={industry.key}
            type="button"
            onClick={() => setActive(industry.key)}
            className={`-mb-px border-b-2 px-6 py-4 text-lg font-semibold capitalize transition-colors sm:text-xl ${
              active === industry.key
                ? "border-brand text-brand"
                : "border-transparent text-muted hover:text-ink-soft"
            }`}
          >
            {industry.label}
          </button>
        ))}
      </div>

      {/* Panel, text fills the left half, the photo fills the right half */}
      <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
        {/* Every industry's text is in the page (so search engines can read all
            four); only the active one is shown. */}
        {industries.map((industry) => (
          <div key={industry.key} hidden={industry.key !== current.key}>
            <h3 className="text-3xl font-extrabold capitalize text-ink sm:text-4xl">{industry.label}</h3>
            <p className="mt-4 leading-relaxed text-muted-soft">{industry.body}</p>
            <Link
              href={industry.href}
              className="mt-6 inline-flex items-center gap-2.5 rounded-md bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Learn More
              <CircleArrow tone="onRed" />
            </Link>
          </div>
        ))}
        <div
          className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl ${
            current.fit === "cover" ? "ring-1 ring-hairline" : ""
          }`}
        >
          <Image
            key={current.key}
            src={current.image}
            alt={current.label}
            fill
            className={current.fit === "cover" ? "object-cover" : "object-contain"}
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </div>
  );
}
