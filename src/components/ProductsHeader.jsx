import React from "react";

function ProductsHeader({ img }) {
  return (
    <div
      className="
        relative w-full h-[200px] md:h-[300px] bg-cover bg-center bg-fixed
        after:content-['Our_Products']
        after:absolute after:inset-0 after:flex after:items-center after:justify-center
        after:text-white after:text-3xl md:after:text-5xl after:font-bold after:text-center
        after:[text-shadow:2px_2px_6px_rgba(0,0,0,0.7)]
      "
      style={{ backgroundImage: `url(${img})` }}
    >
      <div className="absolute inset-0 bg-black/40" />
    </div>
  );
}

export default ProductsHeader;
