import React from 'react'
import Header from "./Header"
import Hero_contenr from './Hero_contenr'

const Hero = () => {
  return (
    <div className='bg-gray-100 min-h-screen w-full flex flex-col'>
      <Header />
      <Hero_contenr />
     </div>
  )
}

export default Hero
