import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { CircleArrow } from "@/components/circle-arrow";
import { FinishingFlow } from "@/components/finishing-flow";
import { IndustriesSection } from "@/components/industries-section";

export const metadata: Metadata = {
  title: "Metal 3D Printing",
  description:
    "Compare three metal 3D printing processes: laser powder bed fusion, binder jetting and lithography metal manufacturing.",
  // Unlisted draft: reachable by direct URL only. Keep it out of search engines
  // and off the sitemap, nav and llms.txt. (This is not access control, anyone
  // with the URL can still view it.) Before launch, every <Confirm> below needs a
  // real answer from Azoth.
  robots: { index: false, follow: false },
};

// A fact Azoth still has to supply. Loud on purpose, so none reach launch unseen.
function Confirm({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded bg-amber-300 box-decoration-clone px-1.5 py-0.5 text-sm font-semibold text-ink">
      [Azoth to confirm: {children}]
    </mark>
  );
}

const lpbfMetals = [
  "Inconel 718",
  "Inconel 725",
  "Inconel 713",
  "stainless steels",
  "titanium",
];

type Process = {
  name: string;
  // Second line under the name, for the other names a process goes by.
  aka?: string;
  icon?: string;
  description: string;
  // Shown under the description, for wording Azoth has to settle.
  note?: ReactNode;
  metals: ReactNode;
  bestFor: ReactNode;
  specs: { label: string; value: ReactNode }[];
  link?: { href: string; label: string };
};

const processes: Process[] = [
  {
    name: "Laser Powder Bed Fusion",
    aka: "LPBF, also called DMLS",
    description: "A laser melts metal powder layer by layer.",
    note: <Confirm>how to describe who prints these parts</Confirm>,
    metals: (
      <ul className="flex flex-col items-start gap-1.5">
        {lpbfMetals.map((metal) => (
          <li key={metal}>
            <Confirm>{metal}</Confirm>
          </li>
        ))}
      </ul>
    ),
    bestFor: <Confirm>LPBF best uses</Confirm>,
    specs: [
      { label: "Part size", value: <Confirm>LPBF part size</Confirm> },
      { label: "Tolerance", value: <Confirm>LPBF tolerance</Confirm> },
      { label: "Surface finish", value: <Confirm>LPBF surface finish</Confirm> },
      { label: "Lead time", value: <Confirm>LPBF lead time</Confirm> },
    ],
  },
  {
    name: "Binder Jetting",
    icon: "/images/BJetting.png",
    description:
      "A binding agent is deposited in the shape of the part, layer by layer. The part is then sintered into fully dense metal.",
    metals: "17-4PH, 316L, pure copper, Mar M247, D2 tool steel",
    bestFor: "Small, detailed, complex parts",
    specs: [
      { label: "Tolerance", value: <Confirm>Binder Jetting tolerance</Confirm> },
      { label: "Surface finish", value: <Confirm>Binder Jetting surface finish</Confirm> },
      { label: "Lead time", value: "7 to 15 days" },
    ],
    link: { href: "/capabilities/binder-jetting", label: "Learn more about Binder Jetting" },
  },
  {
    name: "Lithography Metal Manufacturing",
    aka: "LMM",
    icon: "/images/LMM.png",
    description:
      "Light cures a binder filled with metal powder, layer by layer. The part is then debound and sintered.",
    metals: "316L, 17-4PH, Ti-6Al-4V, pure copper",
    bestFor: "Parts 20 mm or smaller",
    specs: [
      { label: "Tolerance", value: "Up to ±0.05 mm (±0.5%)" },
      { label: "Surface finish", value: "Ra 2 μm without post-processing" },
      { label: "Wall thickness", value: "Down to 50 μm" },
      { label: "Lead time", value: "7 to 15 days" },
    ],
    link: {
      href: "/capabilities/lithography-metal-manufacturing",
      label: "Learn more about Lithography Metal Manufacturing",
    },
  },
];

// Comparison table: one column per process, in the same order as above.
const comparisonColumns = ["Laser Powder Bed Fusion", "Binder Jetting", "LMM"];
const specOf = (process: Process, label: string) =>
  process.specs.find((spec) => spec.label === label)?.value;
const comparisonRows: { label: string; cells: ReactNode[] }[] = [
  { label: "Metals", cells: processes.map((p) => p.metals) },
  { label: "Best for", cells: processes.map((p) => p.bestFor) },
  ...["Tolerance", "Surface finish", "Lead time"].map((label) => ({
    label,
    cells: processes.map((p) => specOf(p, label)),
  })),
];

// Stands in for the LPBF photo until Azoth supplies one.
function PhotoPlaceholder() {
  return (
    <div className="flex aspect-[4/3] w-full max-w-sm flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-white/30 bg-white/5 px-4 text-center">
      <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8 text-white/40" aria-hidden>
        <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="8.5" cy="9.5" r="1.5" fill="currentColor" />
        <path
          d="M4 17l5-5 4 4 3-3 4 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>
        <Confirm>LPBF photo</Confirm>
      </span>
    </div>
  );
}

function SpecRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-white/10 py-3 sm:grid-cols-[9rem_1fr] sm:gap-6">
      <dt className="font-semibold text-white">{label}</dt>
      <dd className="leading-relaxed text-white/70">{children}</dd>
    </div>
  );
}

export default function Metal3dPrintingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="container-az grid items-center gap-12 py-12 lg:grid-cols-2 lg:py-16">
          <div>
            <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl">
              Metal 3D Printing
            </h1>
            <p className="mt-6 max-w-xl leading-relaxed text-white/70">
              There is more than one way to 3D print a metal part. Compare three processes and find
              the one that fits yours.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2.5 rounded-md bg-brand px-7 py-3.5 font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                Request A Quote
                <CircleArrow tone="onRed" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-md border border-white/25 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10"
              >
                Talk to an Azoth Expert
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <Image
              src="/images/defense-blisk.png"
              alt="Machined Inconel 718 blisk"
              width={679}
              height={574}
              className="h-auto w-full max-w-sm lg:max-w-lg"
              sizes="(max-width: 1023px) 24rem, 32rem"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Three processes: dark boxes on white, like the CNC page's applications.
          The two process icons are white artwork, so they need the dark box. */}
      <section className="bg-white py-20">
        <div className="container-az">
          <div className="max-w-3xl">
            <Eyebrow>The Processes</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
              Three Ways to 3D Print Metal
            </h2>
          </div>
          <div className="mt-10 space-y-12">
            {processes.map((process) => (
              <article
                key={process.name}
                className="grid items-center gap-10 rounded-3xl bg-[#26262e] px-6 py-8 text-white sm:px-12 sm:py-10 lg:grid-cols-[2fr_3fr] lg:gap-14 lg:px-14"
              >
                <div className="flex justify-center">
                  {process.icon ? (
                    <Image
                      src={process.icon}
                      alt=""
                      width={1254}
                      height={1254}
                      className="h-auto w-40 sm:w-52 lg:w-64"
                      sizes="(max-width: 1023px) 13rem, 16rem"
                    />
                  ) : (
                    <PhotoPlaceholder />
                  )}
                </div>
                <div>
                  <h3 className="text-3xl font-extrabold sm:text-4xl">{process.name}</h3>
                  {process.aka && (
                    <p className="mt-2 font-semibold text-white/60">{process.aka}</p>
                  )}
                  <p className="mt-5 leading-relaxed text-white/70">{process.description}</p>
                  {process.note && <p className="mt-3 leading-relaxed">{process.note}</p>}
                  <dl className="mt-6 border-b border-white/10">
                    <SpecRow label="Metals">{process.metals}</SpecRow>
                    <SpecRow label="Best for">{process.bestFor}</SpecRow>
                    {process.specs.map((spec) => (
                      <SpecRow key={spec.label} label={spec.label}>
                        {spec.value}
                      </SpecRow>
                    ))}
                  </dl>
                  {process.link && (
                    <Link href={process.link.href} className="link-az mt-5 inline-block">
                      {process.link.label}
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table. Scrolls sideways on phones, with the row labels pinned. */}
      <section className="bg-surface py-20">
        <div className="container-az">
          <div className="max-w-3xl">
            <Eyebrow>Side by Side</Eyebrow>
            <h2 id="compare-heading" className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
              Compare the Processes
            </h2>
          </div>
          <p className="mt-4 text-sm font-medium text-muted-soft lg:hidden">
            Swipe the table to see all three.
          </p>
          <div
            className="mt-6 overflow-x-auto lg:mt-10"
            role="region"
            aria-labelledby="compare-heading"
            tabIndex={0}
          >
            <table className="w-full min-w-[56rem] table-fixed border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-brand">
                  <th
                    scope="col"
                    className="sticky left-0 z-10 w-28 bg-surface py-4 pr-4 sm:w-40"
                  >
                    <span className="sr-only">Detail</span>
                  </th>
                  {comparisonColumns.map((name) => (
                    <th key={name} scope="col" className="px-4 py-4 text-lg font-extrabold text-ink">
                      {name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="border-b border-hairline align-top">
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-surface py-4 pr-4 font-bold text-ink"
                    >
                      {row.label}
                    </th>
                    {row.cells.map((cell, i) => (
                      <td
                        key={comparisonColumns[i]}
                        className="px-4 py-4 leading-relaxed text-muted-soft"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FinishingFlow />

      {/* Closing CTA banner */}
      <section className="bg-brand py-10 text-white">
        <div className="container-az flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-xl font-extrabold sm:text-2xl">
              Not Sure Which Process Fits Your Part?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/85">
              Azoth&apos;s engineers can help you choose.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-4 sm:flex-row">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2.5 rounded-md bg-white px-6 py-3 font-semibold text-ink transition-colors hover:bg-white/90"
            >
              Request A Quote
              <CircleArrow tone="solid" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 rounded-md border border-white/40 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
            >
              Talk to an Azoth Expert
            </Link>
          </div>
        </div>
      </section>

      {/* Industries, shared section used across the site */}
      <IndustriesSection />
    </>
  );
}
