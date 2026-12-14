import React, { useState,useEffect } from 'react'

const App = () => {
  const [count, setcount] = useState(0)
  function increment(){
    setcount(count+1)
  }
  useEffect(()=>{
    console.log("Welcome to MI3 Teach");
  },[])
  return (
    <div className='text-xl bg-blue-200 text-center'>
      <h1>{count}</h1>
      <button onClick={increment} className='bg-gray-500 rounded text-white'>Increment</button>
    </div>
  )
}

export default App
