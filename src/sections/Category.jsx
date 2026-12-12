import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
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
            action={
              <Link
                to="/occasions"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#fef9f5] border border-[#e6dfd3] hover:border-[#4a5a36] text-[12px] font-medium text-[#1e241b] transition-colors"
              >
                <span>Occasions guide</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#4a5a36] transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            }
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {CATEGORIES.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 55} className="h-full">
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
