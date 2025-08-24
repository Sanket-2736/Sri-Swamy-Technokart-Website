import React from 'react'
import { industries_served } from '../assets/constants'
import IndustryCard from './IndustryCard'

function DealtIndustries() {
  return (
    <section className="py-12 px-6 bg-gray-50">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-gray-800">
        Trusted Across Industries
      </h2>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {industries_served.map((item, index) => (
          <IndustryCard key={index} name={item.name} img={item.img} />
        ))}
      </div>
    </section>
  )
}

export default DealtIndustries
