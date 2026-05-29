import React from "react";
import bow from "../assets/bow.png";
import f_8 from "../assets/f-8.jpeg";
import f_6 from "../assets/f-6.jpeg";
import f_7 from "../assets/f-7.jpeg";
import f_9 from "../assets/f-9.jpeg";

import { IoMdArrowDropdown } from "react-icons/io";
import ProductCard from "../components/ProductCard";
import PersonalizedCard from "../components/PersonalizedCard";

const products = [
  {
    id: 1,
    image: f_8,
    collection: "SIGNATURE COLLECTION",
    title: "Blush Serenity",
    price: "6,490 ₽",
  },
  {
    id: 2,
    image: f_6,
    collection: "PREMIUM COLLECTION",
    title: "Garden Romance",
    price: "7,290 ₽",
  },
  {
    id: 3,
    image: f_7,
    collection: "SIGNATURE COLLECTION",
    title: "Blush Serenity",
    price: "6,490 ₽",
  },
  {
    id: 4,
    image: f_9,
    collection: "SIGNATURE COLLECTION",
    title: "Blush Serenity",
    price: "6,490 ₽",
  },
];

const personal = [
  {
    id: 1,
    image: bow,
    title: "Wraps",
  },
  {
    id: 2,
    image: bow,
    title: "Wraps",
  },
  {
    id: 3,
    image: bow,
    title: "Wraps",
  },
  {
    id: 4,
    image: bow,
    title: "Wraps",
  },
  {
    id: 5,
    image: bow,
    title: "Wraps",
  },
  {
    id: 6,
    image: bow,
    title: "Wraps",
  },
  {
    id: 7,
    image: bow,
    title: "Wraps",
  },
];

const BestSeller = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[2fr] lg:grid-cols-[3fr_1fr]  gap-6 mx-auto w-[90%] mt-4">
      {/* left */}
      <div>
        <div className="flex md:justify-start justify-between gap-4 items-center md:-ml-5">
          <h1 className="text-[22px] font-light">Best Sellers</h1>
          <div className="flex justify-center gap-2 items-center">
            <button className="text-[12px] font-light">
              view all bouquets
            </button>
            <IoMdArrowDropdown />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((item) => {
            return (
              <ProductCard
                key={item.id}
                image={item.image}
                collection={item.collection}
                title={item.title}
                price={item.price}
              />
            );
          })}
        </div>
      </div>
      {/* right */}
      <div className="lg:border-l-amber-400 lg:border-l lg:pl-3 pl-0 mt-6 lg:mt-0">
        <h2 className="text-[18px] md:text-[20px] font-light">
          Make it personal
        </h2>
        <p className="font-light text-[15px]">
          Add the perfect finishing touch
        </p>
        {/* First Row */}
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 gap-5 mt-3">
          {personal.slice(0, 3).map((item) => (
            <PersonalizedCard
              key={item.id}
              image={item.image}
              title={item.title}
            />
          ))}
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5 mt-3">
          {personal.slice(3).map((item) => (
            <PersonalizedCard
              key={item.id}
              image={item.image}
              title={item.title}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BestSeller;
