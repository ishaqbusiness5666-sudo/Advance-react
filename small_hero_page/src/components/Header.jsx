import React from 'react'
import Button from './Button'

const Header = () => {
  return (
    <div className='p-4  text-xl font-medium bg-amber-300/80 flex flex-col text-center'>
        <nav className='mx-10 flex flex-row justify-between text-center'>
            <h1><samp className='font-bold text-[tomato]' >B</samp>rand</h1>
            <ul className=' flex flex-row gap-4'>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
            <Button text ="Join Us" />
        </nav>
    </div>
  )
}

export default Header
