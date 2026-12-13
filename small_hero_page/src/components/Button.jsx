import React from 'react'

const Button = (props) => {
  return (
    <div className='text-center cursor-pointer bg-[tomato] text-white px-4 py-2 rounded-md hover:bg-[tomato]-600  active:bg-amber-500 '>
      <button>{props.text}</button>
    </div>
  )
}

export default Button
