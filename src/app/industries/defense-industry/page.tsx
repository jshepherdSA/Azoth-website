import type { Metadata } from "next";
import Image from "next/image";
import { IndustriesSection } from "@/components/industries-section";
import { IndustryGallery, type GalleryPhoto } from "@/components/industry-gallery";
import {
  CapabilityCards,
  CertStrip,
  CtaBanner,
  DarkBox,
  DotList,
  FactBanner,
  IndustryHero,
  ListStrip,
  type TextItem,
} from "@/components/industry-page";

export const metadata: Metadata = {
  title: "Defense",
  description:
    "U.S.-based, ITAR-registered production-scale metal additive manufacturing for defense, mission-critical components, fully qualified materials, and end-to-end integration under one roof.",
};

const heroText =
  "Azoth is a U.S.-based, ITAR-registered manufacturing partner specializing in production-scale metal additive manufacturing. With fully qualified materials, vertically integrated capabilities, and advanced quality systems, Azoth supports defense programs from rapid prototyping through full-rate production.";

const lead =
  "Defense manufacturing demands precision, reliability, and secure, domestic production. Components must perform in extreme environments while meeting strict compliance and traceability requirements.";

const galleryPhotos: GalleryPhoto[] = [
  { src: "/images/blisk.PNG", alt: "Metal additively manufactured blisk", fit: "contain" },
  ...Array.from({ length: 13 }, (_, i) => ({
    src: `/images/defense-new-${i + 1}.png`,
    alt: `Defense component produced with metal additive manufacturing (${i + 1})`,
  })),
];

const capabilities: TextItem[] = [
  {
    title: "Mission-Critical Precision",
    body: "High-performance components with tight tolerances and repeatable quality for demanding defense applications.",
  },
  {
    title: "Complex Geometry & Lightweighting",
    body: "Enable advanced internal structures, part consolidation, and weight reduction not possible with traditional manufacturing.",
  },
  {
    title: "Rapid Development to Production",
    body: "Accelerate timelines with digital manufacturing, moving seamlessly from prototype to production without tooling delays.",
  },
  {
    title: "Secure, U.S.-Based Manufacturing",
    body: "ITAR-compliant production with fully domestic manufacturing, ensuring supply chain control and security.",
  },
  {
    title: "End-to-End Integration",
    body: "Additive manufacturing, MIM, CNC machining, finishing, and inspection, all under one roof.",
  },
];

const applications = [
  "Military vehicles and ground systems",
  "Aerospace and aviation components",
  "Naval and maritime systems",
  "Firearms and weapon system components",
  "Communication, RF, and electronic systems",
  "Unmanned aerial vehicles (UAVs)",
  "Surveillance and reconnaissance systems",
  "Missile and munitions components",
];

const consumerItems = [
  "Triggers, internal components, and slide systems",
  "Frames, grips, and optic mounts",
  "Sights, mag releases, and slide locks",
];

const materials = [
  "Ti64",
  "17-4PH Stainless",
  "316L Stainless",
  "Inconel 625/718",
  "Mar M 247",
  "4140 Steel",
  "D2 Tool Steel",
  "Copper",
];

const performance = [
  { value: "7–15 days", caption: "Lead times" },
  { value: "+/- 0.5% or .005″", caption: "Tolerances" },
  { value: "2–4 µm Ra", caption: "Surface finish" },
  { value: "MPIF 35, ASTM B883, ISO 22068", caption: "Materials certified to" },
];

export default function DefensePage() {
  return (
    <>
      <IndustryHero
        name="Defense"
        title="Advanced Additive Manufacturing for Defense Applications"
        text={heroText}
        image={{
          src: "/images/hero-defense.jpg",
          alt: "Soldier wearing a helmet with four-lens night vision goggles",
          width: 2400,
          height: 1600,
        }}
      />
      <CertStrip />

      {/* Lead + parts gallery */}
      <section className="bg-white py-20">
        <div className="container-az">
          <p className="max-w-4xl text-xl font-bold leading-snug text-ink sm:text-2xl">{lead}</p>
          <div className="mt-10">
            <IndustryGallery photos={galleryPhotos} />
          </div>
        </div>
      </section>

      <FactBanner title="Performance" facts={performance} />
      <CapabilityCards title="Key Capabilities for Defense Manufacturing" items={capabilities} />
      <ListStrip title="Materials" items={materials} />

      <section className="bg-white py-20">
        <div className="container-az space-y-20">
          <DarkBox
            title="Applications in Defense"
            image={{
              src: "/images/defense-blisk.png",
              alt: "Machined Inconel 718 blisk",
              width: 679,
              height: 574,
            }}
          >
            <DotList items={applications} tone="dark" className="mt-6 sm:grid-cols-2" />
          </DarkBox>

          {/* These parts are black, so they stay on white rather than in a dark box. */}
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">
                Consumer Defense Capabilities
              </h2>
              <p className="mt-4 leading-relaxed text-muted-soft">
                Azoth supports precision manufacturing for consumer defense applications, delivering
                high-performance firearm components with advanced customization.
              </p>
              <DotList items={consumerItems} tone="light" className="mt-6" />
              <p className="mt-6 leading-relaxed text-muted-soft">
                Additive manufacturing enables{" "}
                <strong className="font-semibold text-ink">
                  custom geometries, weight optimization, and enhanced durability
                </strong>
                , while advanced coatings and finishes provide both performance and differentiated
                aesthetics.
              </p>
            </div>
            <Image
              src="/images/untitled-design-1-1.png"
              alt="Defense-grade additively manufactured components"
              width={1000}
              height={1000}
              className="mx-auto h-auto w-full max-w-md"
              sizes="(max-width: 1023px) 100vw, 28rem"
            />
          </div>
        </div>
      </section>

      <CtaBanner />
      <IndustriesSection />
    </>
  );
}
