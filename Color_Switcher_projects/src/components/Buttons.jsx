import React from 'react'

const Buttons = ({items,key,colorfun}) => {
  return (
    <div>
      <button className={`m-4 rounded ${items.bgClass} text-white px-4 py-2`} onClick={() => colorfun(items)} key={key}>{items.name}</button>
    </div>
  )
}

export default Buttons
