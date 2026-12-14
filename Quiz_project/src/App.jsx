import React from 'react'
import Timer from './compnents/Timer'
import Question from './compnents/Question'
import { useState } from 'react'
import Result from './compnents/Result'

const App = () => {
  const [IsTimeCompleted, setIsTimeCompleted] = useState(false)
  const [IsCompleted, setIsCompleted] = useState(false)
  const [Score, setScore] = useState(0)
  function reloadfun(){
    window.location.reload()
  }
  return (<>
    {IsCompleted||IsTimeCompleted?
    <div className='mt-40' >
      <Result Score={Score} />
      <button className='bg-gray-700 font-blod mt-10 rounded w-[20rem] h-[3rem]' onClick={reloadfun}>Rest</button>
    </div>
    :
    <div>
      <Timer setIsTimeCompleted={setIsTimeCompleted} />
      <Question setIsCompleted ={setIsCompleted} Score={Score} setScore={setScore} />
      </div>}
    </>
  )
}

export default App
