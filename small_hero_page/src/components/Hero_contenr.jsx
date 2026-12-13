import React from 'react'
import Button from './Button'

const Hero_contenr = () => {
  return (
    <div className='my-35 font-blod text-center flex flex-col w-full items-center'>
      <h2 className='text-7xl max-w-200 leading-25'>The Best Way To Review <span className='bg-amber-200 rounded-2xl' >Creative</span> Assets</h2>
      <p className='max-w-200 my-4'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sit omnis quis similique autem quidem, necessitatibus pariatur blanditiis dolor ipsa sed hic rem dolorum, at voluptatum aspernatur animi dicta ut quo.</p>
      <div className='text-3xl'>
        <Button text="Get start"/>
    </div>
      </div>
  )
}

export default Hero_contenr
