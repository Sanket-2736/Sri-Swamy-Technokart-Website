import React from 'react'

function AboutTopBanner({ img }) {
  return (
    <section className="w-full py-12 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left: Text */}
        <div className="space-y-6">
          <h2 className="text-4xl font-bold text-gray-800">About Us</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Sarah International is a leading industrial general trading company, 
            specializing in providing high-quality products and services customized 
            to match our customer’s unique requirements.
          </p>

          <h3 className="text-2xl font-semibold text-gray-800">Overview</h3>
          <p className="text-lg text-gray-700 leading-relaxed">
            Our industry expertise, customer focus, customized solutions, quality assurance, 
            and dependability make us the ideal partner for all your procurement needs 
            across various industries. We are committed to delivering high-quality products 
            and services that meet our customer’s needs and exceed their expectations.
          </p>
        </div>

        {/* Right: Image */}
        <div className="flex justify-center">
          <img
            src={img}
            alt="About Sarah International"
            className="rounded-2xl shadow-lg w-full max-w-md md:max-w-lg object-cover"
          />
        </div>
      </div>
    </section>
  )
}

export default AboutTopBanner
