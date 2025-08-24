import React from "react";
import { why_us_image } from "../assets/constants";

export default function WhyUs() {
  return (
    <section className="w-full py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-10">
        <div className="md:w-1/2">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">Why Us?</h2>

          <div className="space-y-4 text-gray-700">
            <p>
              <span className="font-semibold">Industry Expertise:</span> With
              extensive experience across mining, oil & gas, cement, and other
              industries, our team combines deep expertise and a strong network
              to deliver top-quality products at competitive prices.
            </p>

            <p>
              <span className="font-semibold">Customer Focus:</span> We
              prioritize our customers’ unique requirements, working closely
              with them to understand their needs and deliver tailored solutions
              that exceed expectations.
            </p>

            <p>
              <span className="font-semibold">Customized Solutions:</span> Our
              expertise allows us to provide personalized procurement solutions,
              whether it’s a single product or a complete industrial project.
            </p>

            <p>
              <span className="font-semibold">Quality Assurance:</span> At Sarah
              International, quality is our top priority. We are committed to
              delivering products that consistently meet or exceed customer
              expectations, with rigorous testing and inspection to ensure full
              compliance with industry standards.
            </p>

            <p>
              <span className="font-semibold">Dependability:</span> We recognize
              the critical importance of timely delivery in the industrial
              sector. Our dedicated team ensures that all products are delivered
              reliably, on schedule, and without any hassle.
            </p>
          </div>
        </div>

        <div className="md:w-1/2">
          <img
            src={why_us_image}
            alt="Why Us Illustration"
            className="w-full h-auto rounded-lg shadow-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
}
