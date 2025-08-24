import React from 'react'
import { about_images } from '../assets/constants'
import AboutTopBanner from '../components/AboutTopBanner'
import AboutBottomBanner from '../components/AboutBottomBanner'

function About() {
  return (
    <div className='mt-16'>
        <AboutTopBanner img={about_images[0]}/>
        <AboutBottomBanner img={about_images[1]}/>
    </div>
  )
}

export default About