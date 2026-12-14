import React from 'react'

const Box = ({BoxColor}) => {
  return (
      <div className={` flex items-center justify-center text-white rounded-4xl  text-5xl h-80 w-80 ba ${BoxColor.bgClass} text-center`} >
        {BoxColor.name}
      </div>  
      )
}

export default Box
