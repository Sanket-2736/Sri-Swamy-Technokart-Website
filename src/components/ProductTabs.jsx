import React, { useState } from "react";
import { products_array } from "../assets/constants";

function ProductTabs() {
  const [activeTab, setActiveTab] = useState("All");

  const allImages = products_array.flatMap((item) => item.imgs);

  const currentImages =
    activeTab === "All"
      ? allImages
      : products_array.find((item) => item.company_name === activeTab)?.imgs || [];

  return (
    <div className="w-full py-10 px-6">
      {/* Tabs */}
      <div className="flex flex-wrap gap-3 justify-center mb-8">
        <button
          className={`px-4 py-2 rounded-lg font-medium transition ${
            activeTab === "All"
              ? "bg-green-600 text-white shadow-lg"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
          onClick={() => setActiveTab("All")}
        >
          All
        </button>

        {products_array.map((product, index) => (
          <button
            key={index}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              activeTab === product.company_name
                ? "bg-green-600 text-white shadow-lg"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
            onClick={() => setActiveTab(product.company_name)}
          >
            {product.company_name}
          </button>
        ))}
      </div>

      {/* Images Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {currentImages.map((img, index) => (
          <div
            key={index}
            className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition border border-gray-300 aspect-square"
          >
            <img
              src={img}
              alt={`product-${index}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductTabs;
