import React from "react";
import { CATEGORIES } from "../data/storeData";
import CategoryCard from "../components/CategoryCard";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";

const Category = () => {
  return (
    <section
      id="categories"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-14"
    >
      <div className="rounded-3xl bg-white/85 border border-[#e6dfd3] p-5 sm:p-8 shadow-[0_12px_36px_rgba(30,36,27,0.03)]">
        <Reveal>
          <SectionHeader
            eyebrow="Shop by Occasion"
            title="Curated for every milestone"
            subtitle="Thoughtfully arranged bouquets tailored to celebrate life's most meaningful moments."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
          {CATEGORIES.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 65} className="h-full">
              <CategoryCard
                image={item.image}
                title={item.title}
                desc={item.desc}
                slug={item.slug}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Category;
