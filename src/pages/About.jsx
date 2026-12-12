import React from "react";
import { Link } from "react-router-dom";
import { Flower2, Leaf, Recycle } from "lucide-react";
import Layout from "../components/Layout";
import Reveal from "../components/Reveal";
import bigflowerImage from "../assets/bigflowerImage.jpg";

const PILLARS = [
  {
    icon: Flower2,
    title: "Daily Farm Selection",
    desc: "We partner directly with trusted local and greenhouse growers so stems arrive at peak freshness.",
  },
  {
    icon: Recycle,
    title: "Mindful Presentation",
    desc: "Breathable kraft papers, reusable linens, and natural mulberry silk ribbons replace single-use plastics.",
  },
  {
    icon: Leaf,
    title: "Seasonal Rhythm",
    desc: "Our arrangements evolve every week to honor what blooms most vibrantly in nature right now.",
  },
];

const About = () => {
  return (
    <Layout>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-16 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <Reveal>
            <p className="font-editorial italic text-[16px] text-[#4a5a36]">
              About OrgaFlow
            </p>
            <h1 className="mt-2 text-[34px] sm:text-[46px] font-normal text-[#1e241b] leading-[1.08]">
              Thoughtful flowers. Meaningful moments.
            </h1>
            <p className="mt-4 text-[15px] sm:text-[16px] text-[#5b6357] leading-relaxed max-w-xl">
              Founded in Moscow as an independent botanical studio, OrgaFlow
              crafts organic, unhurried floral compositions that honor gesture,
              texture, and seasonal light.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/collections"
                className="px-6 py-3 rounded-full bg-[#4a5a36] hover:bg-[#384628] text-white text-[13px] font-medium transition-colors"
              >
                Explore our bouquets
              </Link>
              <Link
                to="/weddings"
                className="px-6 py-3 rounded-full border border-[#e6dfd3] bg-white hover:border-[#4a5a36] text-[#1e241b] text-[13px] font-medium transition-colors"
              >
                Bridal atelier
              </Link>
            </div>
          </Reveal>

          <Reveal variant="scale">
            <div className="rounded-3xl overflow-hidden bg-[#f5efe6] border border-[#e6dfd3] shadow-[0_20px_50px_rgba(30,36,27,0.08)]">
              <img
                src={bigflowerImage}
                alt="OrgaFlow floral studio craftsmanship"
                className="w-full h-[360px] sm:h-[440px] object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PILLARS.map((pillar, idx) => {
            const IconComp = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={idx * 75}>
                <div className="h-full rounded-3xl bg-white border border-[#e6dfd3] p-6 sm:p-7 space-y-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#f5efe6] text-[#4a5a36] flex items-center justify-center">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h2 className="text-[20px] font-normal text-[#1e241b]">
                    {pillar.title}
                  </h2>
                  <p className="text-[14px] text-[#5b6357] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </Layout>
  );
};

export default About;
