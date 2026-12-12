import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ATELIER_CRAFT_STORIES } from "../data/storeData";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";

const EditorialShowcase = () => {
  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-14">
      <div className="rounded-3xl bg-[#f5efe6]/75 border border-[#e6dfd3] p-5 sm:p-8 lg:p-10">
        <Reveal>
          <SectionHeader
            eyebrow="The OrgaFlow Standard"
            title="Crafted with botanical intention"
            subtitle="Every arrangement balances seasonal color harmony, architectural foliage, and slow-opening blooms."
            action={
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#e6dfd3] hover:border-[#4a5a36] text-[12px] font-medium text-[#1e241b] transition-colors"
              >
                <span>Our studio story</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#4a5a36] transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            }
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {ATELIER_CRAFT_STORIES.map((story, idx) => (
            <Reveal key={story.id} delay={idx * 75} className="h-full">
              <article className="group h-full rounded-2xl overflow-hidden bg-white border border-[#e6dfd3] shadow-[0_6px_22px_rgba(30,36,27,0.04)] flex flex-col">
                <div className="aspect-[16/11] w-full overflow-hidden bg-[#f5efe6] relative">
                  <img
                    src={story.image}
                    alt={story.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[10px] font-medium uppercase tracking-wider text-[#384628]">
                    {story.tag}
                  </span>
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[19px] font-medium text-[#1e241b]">
                      {story.title}
                    </h3>
                    <p className="mt-2 text-[13px] text-[#5b6357] leading-relaxed">
                      {story.desc}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EditorialShowcase;
