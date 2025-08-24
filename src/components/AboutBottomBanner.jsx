import React from 'react'

function AboutBottomBanner({ img }) {
  return (
    <section className="w-full py-12 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left: Image */}
        <div className="flex justify-center">
          <img
            src={img}
            alt="Our Mission and Why Us"
            className="rounded-2xl shadow-lg w-full max-w-md md:max-w-lg object-cover"
          />
        </div>

        {/* Right: Text */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-gray-800">Our Mission</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            World Class Quality Products from India, with a strong commitment to 
            On-Time Delivery. We ensure that every product we deliver reflects our 
            dedication to excellence and reliability.
          </p>

          <h3 className="text-2xl font-semibold text-gray-800">Why Us?</h3>
          <p className="text-lg text-gray-700 leading-relaxed">
            We are your one-stop shop for sourcing products from India. Our dedicated 
            team specializes in procurement across PAN India, supported by a central 
            warehousing facility that allows us to consolidate cargo efficiently for 
            shipment. Whether by sea or air freight, we guarantee competitive prices 
            and seamless door-to-door delivery to meet your business needs.
          </p>
        </div>
      </div>
    </section>
  )
}

export default AboutBottomBanner
