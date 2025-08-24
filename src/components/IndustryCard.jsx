import React from "react";

function IndustryCard({ name, img }) {
  return (
    <div
      className="
        relative w-72 h-48 rounded-2xl overflow-hidden
        bg-cover bg-center shadow-lg hover:shadow-2xl transition-shadow duration-300
        after:content-[attr(data-name)] after:absolute after:bottom-0 after:left-0 after:right-0
        after:bg-black/50 after:text-white after:text-xl after:text-center
        after:py-3 after:font-semibold
      "
      style={{ backgroundImage: `url(${img})` }}
      data-name={name}
    />
  );
}

export default IndustryCard;
