import React from 'react'
import { bottom_banner_image } from '../assets/constants'

function BottomHomeBanner() {
  return (
    <div
      className="
        relative w-full h-[400px] bg-fixed bg-cover bg-center rounded-2xl overflow-hidden
        after:content-['“We_are_all_about_customer_satisfaction._Our_expertise_is_sourcing_products_for_a_wide_range_of_Industries_such_as_Oil_and_Gas,_Cement_Industry,_and_Mining_Industries_to_name_a_few.”']
        after:absolute after:inset-0 after:flex after:items-center after:justify-center after:px-6
        after:text-white after:text-lg md:after:text-2xl after:font-semibold after:text-center
        after:[text-shadow:2px_2px_6px_rgba(0,0,0,0.7)]
      "
      style={{ backgroundImage: `url(${bottom_banner_image})` }}
    >
      {/* Light green overlay */}
      <div className="absolute inset-0 bg-green-500/30" />
    </div>
  )
}

export default BottomHomeBanner
