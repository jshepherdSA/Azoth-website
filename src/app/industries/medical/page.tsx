import type { Metadata } from "next";
import Image from "next/image";
import { IndustriesSection } from "@/components/industries-section";
import { type GalleryPhoto } from "@/components/industry-gallery";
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
  title: "Medical",
  description:
    "Production-scale metal additive manufacturing for medical, ISO 13485-certified processes, fully qualified materials, and vertically integrated capabilities, all delivered in the USA.",
};

const heroText =
  "Azoth is a production-scale metal additive manufacturing partner, providing fully qualified materials, ISO 13485-certified processes, and vertically integrated capabilities, all delivered in the USA.";

const lead =
  "The medical industry demands precision, reliability, and full regulatory compliance. From surgical tools to implants and complex device components, manufacturers must deliver high-performance parts while accelerating development timelines.";

const galleryPhotos: GalleryPhoto[] = [
  { src: "/images/medical-new-1.png", alt: "Spinal implant component" },
  { src: "/images/medical-new-2.png", alt: "Medical device component" },
  { src: "/images/medical-new-3.png", alt: "Surgical instrument" },
  { src: "/images/medical-new-4.png", alt: "Medical-grade metal part" },
  { src: "/images/medical-new-5.png", alt: "Orthopedic component" },
  { src: "/images/medical-new-6.png", alt: "Precision medical component" },
];

const capabilities: TextItem[] = [
  {
    title: "Surgical Precision & Tight Tolerances",
    body: "Azoth manufactures components with exceptional accuracy and repeatability, meeting the stringent tolerances required for medical devices and surgical applications.",
  },
  {
    title: "Superior Surface Finish",
    body: "Unlike many additive technologies, Azoth delivers parts with market-ready surface finishes and minimal post-processing, reducing time, cost, and variability.",
  },
  {
    title: "Micro-Scale & Complex Geometries",
    body: "NPJ technology enables production of extremely small, intricate parts with resolutions of +/- 25 microns, ideal for surgical tools, dental components, and micro devices.",
  },
  {
    title: "Scalable from Prototype to Production",
    body: "From early-stage prototyping to high-volume production, Azoth uses consistent equipment and validated processes, eliminating the need for requalification as programs scale.",
  },
  {
    title: "End-to-End Manufacturing Integration",
    body: "Beyond printing, Azoth provides post-processing, finishing, machining, and inspection, delivering fully finished, end-use components.",
  },
  {
    title: "Full Lifecycle Partnership",
    body: "From Design for Additive Manufacturing (DfAM) through production, Azoth acts as a strategic partner, supporting innovation, optimization, and long-term manufacturing success.",
  },
];

const applications = [
  "Surgical instrumentation and robotic end-effectors",
  "Patient-specific implants and components",
  "Diagnostic and therapeutic device parts",
  "R&D tooling, fixtures, and custom equipment",
  "Rapid prototyping and design iteration",
];

const quality = [
  "ISO 13485:2016 and ISO 9001:2015 certified",
  "Full material traceability",
  "ISO 10993-compliant materials",
  "PPAP, IQ / OQ / PQ experience",
];

const materials = ["Ti64", "316L Stainless", "17-4PH Stainless"];

const performance = [
  { value: "4–15 days", caption: "Lead times" },
  { value: "+/- 0.5% or .005″", caption: "Tolerances" },
  { value: "2–4 µm Ra", caption: "Surface finish" },
];

export default function MedicalPage() {
  return (
    <>
      <IndustryHero
        name="Medical"
        title="Advanced Additive Manufacturing for Medical Innovation"
        text={heroText}
        image={{
          src: "/images/hero-medical.jpg",
          alt: "Surgeon in a mask and cap beside a draped surgical robot",
          width: 2400,
          height: 1600,
        }}
        photo="plain"
        imagePosition="object-[30%_center]"
      />
      <CertStrip />

      {/* Lead + six product photos */}
      <section className="bg-white py-20">
        <div className="container-az">
          <p className="max-w-4xl text-xl font-bold leading-snug text-ink sm:text-2xl">{lead}</p>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {galleryPhotos.map((p) => (
              <div
                key={p.src}
                className="relative aspect-square overflow-hidden rounded-2xl bg-surface ring-1 ring-hairline"
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <FactBanner title="Performance" facts={performance} />
      <CapabilityCards title="Key Capabilities for Medical Manufacturing" items={capabilities} />
      <ListStrip title="Materials" items={materials} />

      <section className="bg-white py-20">
        <div className="container-az space-y-12">
          <DarkBox
            title="Applications in Medical Manufacturing"
            image={{
              src: "/images/medical-27.png",
              alt: "Medical-grade additively manufactured components",
              width: 2000,
              height: 1200,
            }}
          >
            <DotList items={applications} tone="dark" className="mt-6" />
          </DarkBox>
          <DarkBox
            title="Medical-Grade Quality"
            image={{
              src: "/images/medical-new-1.png",
              alt: "Spinal implant component",
              width: 500,
              height: 500,
            }}
            flip
          >
            <DotList items={quality} tone="dark" className="mt-6" />
            <p className="mt-5 leading-relaxed text-white/70">
              Every part is inspected and delivered with a Certificate of Inspection to ensure full
              compliance.
            </p>
          </DarkBox>
        </div>
      </section>

      <CtaBanner />
      <IndustriesSection />
    </>
  );
}
