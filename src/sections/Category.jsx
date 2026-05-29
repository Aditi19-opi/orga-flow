import f_1 from "../assets/f-1.jpeg";
import f_2 from "../assets/f-2.jpeg";
import f_3 from "../assets/f-3.jpeg";
import f_4 from "../assets/f-4.jpeg";
import f_5 from "../assets/f-5.jpeg";

import CategoryCard from "../components/CategoryCard";
import React from "react";

const categories = [
  {
    id: 1,
    image: f_1,
    title: "Romance",
    desc: "Express love beautifully",
  },
  {
    id: 2,
    image: f_2,
    title: "Birthday",
    desc: "Express love beautifully",
  },
  {
    id: 3,
    image: f_3,
    title: "Wedding",
    desc: "Express love beautifully",
  },
  {
    id: 4,
    image: f_4,
    title: "Mother's day",
    desc: "Express love beautifully",
  },
  {
    id: 5,
    image: f_5,
    title: "Spring",
    desc: "Express love beautifully",
  },
];
const Category = () => {
  return (
    <section className="p-3 rounded-2xl bg-white mx-auto w-[90%]">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {categories.map((item) => {
          return (
            <CategoryCard
              key={item.id}
              image={item.image}
              title={item.title}
              desc={item.desc}
            />
          );
        })}
      </div>
    </section>
  );
};

export default Category;
