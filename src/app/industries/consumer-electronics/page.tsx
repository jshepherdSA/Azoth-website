import type { Metadata } from "next";
import Image from "next/image";
import { IndustriesSection } from "@/components/industries-section";
import {
  CapabilityCards,
  CertStrip,
  CtaBanner,
  IndustryHero,
  type TextItem,
} from "@/components/industry-page";

export const metadata: Metadata = {
  title: "Consumer Electronics",
  description:
    "Azoth is a digital manufacturing partner for consumer electronics, miniaturized, complex metal components with fine features, tight tolerances, and rapid iteration to production.",
};

const heroText =
  "Azoth partners with consumer electronics companies as a digital manufacturing partner, enabling rapid iteration, complex part production, and flexible manufacturing strategies, helping teams accelerate development timelines, reduce costs, and bring differentiated products to market faster.";

const lead =
  "The consumer electronics industry demands constant innovation, driven by shorter product lifecycles, evolving user expectations, and increasing pressure to deliver smaller, smarter, and more integrated devices.";

const leadDetail =
  "From wearable technology and smart home devices to mobile hardware and semiconductor-adjacent components, manufacturers must balance speed, precision, and scalability at every stage of development.";

const capabilitiesIntro =
  "Using technologies like binder jetting and lithography-based metal additive manufacturing, Azoth produces precision metal parts with fine features, tight tolerances, and high repeatability, ideal for compact, performance-critical devices.";

const capabilities: TextItem[] = [
  {
    title: "Miniaturized, Complex Components",
    body: "Azoth specializes in geometries that are difficult or impossible to machine or mold, such as internal channels, lattice structures, and intricate housings. These are essential for wearables, connectors, thermal components, and micro-mechanisms where space is limited and performance is critical.",
  },
  {
    title: "Rapid Iteration to Production",
    body: "Electronics companies operate on aggressive product development cycles. Azoth enables fast design iteration and validation, then seamlessly transitions those same designs into serial production, eliminating the need to retool or redesign for manufacturability.",
  },
  {
    title: "Thermal and Structural Performance",
    body: "Metal additive manufacturing allows for optimized heat dissipation, integrated heat sinks, thermal spreaders, and high-strength parts in compact form factors, key for smartphones, AR/VR systems, and power electronics.",
  },
  {
    title: "Supply Chain Flexibility & Digital Inventory",
    body: "Azoth's model supports on-demand manufacturing and localized production, reducing reliance on overseas tooling and long lead times. Especially valuable for product launches, service parts, and managing demand variability.",
  },
  {
    title: "Production-Grade Quality Systems",
    body: "With experience across automotive, medical, and defense sectors, Azoth brings rigorous quality control, traceability, and process validation, helping electronics OEMs confidently deploy additively manufactured metal parts in end-use applications.",
  },
  {
    title: "Addressing Key Manufacturing Challenges",
    body: "Azoth directly addresses the core pressures of consumer electronics manufacturing: accelerating time to market, enabling design complexity and miniaturization, reducing tooling costs for low-volume production, and increasing supply chain agility through domestic, on-demand manufacturing.",
  },
];

const cncIntro =
  "For many consumer electronics components, particularly where complexity, scale, and cost intersect, Azoth's additive approach outperforms traditional CNC machining:";

const cnc: TextItem[] = [
  {
    title: "Complexity without cost penalty",
    body: "Internal geometries, undercuts, and fine lattice structures are produced in a single build, eliminating multi-axis machining setups, custom fixturing, and secondary operations.",
  },
  {
    title: "Reduced material waste",
    body: "Unlike subtractive machining that removes material from billet, Azoth's processes use only the material needed, improving efficiency, especially for high-cost alloys.",
  },
  {
    title: "Scalable economics at volume",
    body: "For small, intricate parts, additive manufacturing can outperform machining on cost by eliminating setup time, tool wear, and cycle-time constraints.",
  },
  {
    title: "Part consolidation",
    body: "Multiple machined components can often be combined into a single printed part, reducing assembly, tolerance stack-up, and supply chain complexity.",
  },
  {
    title: "Faster time to production",
    body: "No tooling or complex process development required, programs move directly from design to production, critical in fast-moving electronics markets.",
  },
];

const applications: TextItem[] = [
  {
    title: "Rapid Prototyping & Design Iteration",
    body: "Move from concept to functional metal part in days, iterating designs without tooling so you can validate and refine ahead of production.",
  },
  {
    title: "Enclosures, Housings & Structural Components",
    body: "Complex, lightweight housings and structural parts with integrated features, consolidating assemblies into single durable printed components.",
  },
  {
    title: "Precision Components for Consumer Devices",
    body: "Small, intricate metal parts with fine features and tight tolerances for wearables, mobile hardware, and connected devices.",
  },
  {
    title: "Thermal Components & Heat Management",
    body: "Integrated heat sinks, thermal spreaders, and conformal cooling channels that optimize heat dissipation in compact form factors.",
  },
  {
    title: "Jigs, Fixtures & Manufacturing Tooling",
    body: "Custom production aids, jigs, and fixtures produced on demand to support assembly, inspection, and manufacturing lines.",
  },
  {
    title: "Bridge & Low-Volume Production",
    body: "Cost-effective bridge and low-volume runs that span the gap between prototype and full-scale production, no hard tooling required.",
  },
];

export default function ConsumerElectronicsPage() {
  return (
    <>
      <IndustryHero
        name="Consumer Electronics"
        title="Advanced Additive Manufacturing for Consumer Electronics Innovation"
        text={heroText}
        image={{
          src: "/images/hero-consumer-electronics.jpg",
          alt: "Two virtual reality headsets with handheld controllers",
          width: 2400,
          height: 1600,
        }}
        photo="white"
      />
      <CertStrip />

      {/* Lead */}
      <section className="bg-white py-20">
        <div className="container-az grid items-center gap-12 lg:grid-cols-2">
          <Image
            src="/images/oakley-hstn-flipped.png"
            alt="Smart glasses"
            width={1584}
            height={702}
            className="mx-auto h-auto w-full max-w-xl"
            sizes="(max-width: 1023px) 100vw, 36rem"
          />
          <div>
            <p className="text-xl font-bold leading-snug text-ink sm:text-2xl">{lead}</p>
            <p className="mt-4 leading-relaxed text-muted-soft">{leadDetail}</p>
          </div>
        </div>
      </section>

      <CapabilityCards
        title="Key Capabilities for Consumer Electronics"
        intro={capabilitiesIntro}
        items={capabilities}
      />

      {/* A Compelling Alternative to CNC Machining, dark band */}
      <section className="bg-ink py-20 text-white">
        <div className="container-az grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              A Compelling Alternative to CNC Machining
            </h2>
            <p className="mt-4 leading-relaxed text-white/70">{cncIntro}</p>
            <Image
              src="/images/watch-3.png"
              alt="Precision watch case components"
              width={750}
              height={750}
              className="mx-auto mt-10 h-auto w-full max-w-md"
              sizes="(max-width: 1023px) 100vw, 28rem"
            />
          </div>
          <ul className="border-b border-white/10">
            {cnc.map((item) => (
              <li key={item.title} className="border-t border-white/10 py-6">
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-white/70">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Applications in Consumer Electronics, dark tiles on white */}
      <section className="bg-white py-20">
        <div className="container-az">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">
              Applications in Consumer Electronics
            </h2>
            <p className="mt-4 leading-relaxed text-muted-soft">
              Azoth delivers across the full product development and production lifecycle:
            </p>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {applications.map((app) => (
              <li key={app.title} className="rounded-2xl bg-[#26262e] p-7 text-white">
                <h3 className="text-lg font-bold leading-snug xl:text-xl">{app.title}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{app.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner />
      <IndustriesSection />
    </>
  );
}
