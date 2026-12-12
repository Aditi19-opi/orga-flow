import React from "react";
import { Link } from "react-router-dom";
import { Flower2, Leaf, Recycle } from "lucide-react";
import Layout from "../components/Layout";
import Reveal from "../components/Reveal";
import bigflowerImage from "../assets/bigflowerImage.jpg";
import { ATELIER_CRAFT_STORIES } from "../data/storeData";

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
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-16 space-y-16">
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

        {/* Sourcing Pillars */}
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

        {/* Craftsmanship Visual Gallery */}
        <div>
          <div className="mb-6">
            <p className="font-editorial italic text-[16px] text-[#4a5a36]">
              Inside the Studio
            </p>
            <h2 className="text-[28px] sm:text-[32px] font-normal text-[#1e241b]">
              How every bouquet comes together
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ATELIER_CRAFT_STORIES.map((story) => (
              <article
                key={story.id}
                className="rounded-3xl overflow-hidden bg-white border border-[#e6dfd3] shadow-xs"
              >
                <div className="aspect-[16/11] bg-[#f5efe6] overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[11px] uppercase tracking-wider text-[#4a5a36] font-medium">
                    {story.tag}
                  </p>
                  <h3 className="mt-1 text-[20px] font-normal text-[#1e241b]">
                    {story.title}
                  </h3>
                  <p className="mt-2 text-[13px] text-[#5b6357] leading-relaxed">
                    {story.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
