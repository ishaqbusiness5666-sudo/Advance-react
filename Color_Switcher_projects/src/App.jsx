import React from 'react'
import { useState } from 'react'
import Buttons from './components/Buttons';
import Box from "./components/Box"
const App = () => {
  const colors = [
  { name: "Pink", bgClass: "bg-pink-400" },
  { name: "Red", bgClass: "bg-red-500" },
  { name: "Blue", bgClass: "bg-blue-500" },
  { name: "Light Blue", bgClass: "bg-sky-300" },
  { name: "Tomato", bgClass: "bg-orange-500" },
  { name: "Light Green", bgClass: "bg-green-300" },
];
  const [BoxColor, setBoxColor] = useState({ name: "Pink", bgClass: "bg-pink-400" })
  function colorfun(items){
    setBoxColor(items)
  }
  return (
    <div className='flex flex-col text-center items-center  w-full h-full' >
      <h2 className='text-3xl my-10' >🎨Color Switcher</h2>
      <div className='flex flex-row' >
      {colors.map((items,index)=>{
        return(
          <Buttons colorfun={colorfun} items={items} key={index}/>
        )
      })}
      </div>
      <Box BoxColor={BoxColor}/>
    </div>
  )
}

export default App
