import React from 'react'
import Hero from '../components/Hero'
import WhyUs from '../components/WhyUs'
import DealtIndustries from '../components/DealtIndustries'
import BottomHomeBanner from '../components/BottomHomeBanner'

function Home() {
  return (
    <div className='mt-16'>
        <Hero/>
        <WhyUs/>
        <DealtIndustries/>
        <BottomHomeBanner className='mb-[50px]'/>
    </div>
  )
}

export default Home