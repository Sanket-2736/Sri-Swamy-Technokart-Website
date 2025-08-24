import { useState, useEffect } from "react";
import { Comapany_Logo, hero_images } from "../assets/constants";
import { Link } from "react-router-dom";

export default function Hero() {
  const [current, setCurrent] = useState(0);

  // Cycle images every 2.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % hero_images.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {hero_images.map((img, index) => (
        <div
          key={index}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${
            index === current ? "opacity-100 z-0" : "opacity-0 z-0"
          }`}
        >
          <img
            src={img}
            alt={`Hero ${index + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Dark overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10"></div>

      {/* Hero Text */}
      <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center text-center px-4 z-20">
        {/* Brand Name */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 text-transparent bg-clip-text drop-shadow-lg">
          Sri Swamy Technokart
        </h2>

        {/* Main Headline */}
        <h1 className="text-white text-xl sm:text-4xl md:text-5xl font-bold mb-6 max-w-3xl leading-tight drop-shadow-lg">
          Delivering the world’s finest industrial products, serving our customers globally with excellence.
        </h1>

        {/* CTA Button */}
        <Link
          to="/products"
          className="bg-transparent border-4 hover:cursor-pointer border-yellow-300 text-white px-8 py-4 rounded-md text-lg font-medium transition-all duration-300 hover:font-bold hover:text-xl hover:text-white hover:scale-105 shadow-sm hover:shadow-lg"
        >
          Our Products
        </Link>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {hero_images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === current
                ? "bg-white scale-125"
                : "bg-white/50 hover:bg-white/75"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
