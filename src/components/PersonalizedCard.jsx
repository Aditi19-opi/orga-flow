import React from "react";

const PersonalizedCard = ({ image, title }) => {
  return (
    <div className="border border-amber-400 rounded-xl p-0.5 flex flex-col items-center">
      <img src={image} className="object-cover" alt="" />
      <p className="text-[10px]">{title}</p>
    </div>
  );
};

export default PersonalizedCard;
