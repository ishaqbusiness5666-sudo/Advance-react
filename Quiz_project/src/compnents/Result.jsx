import React from 'react'
import Questions from '../question.json'

const Result = ({Score}) => {
  return (
    <div className='font-bold text-5xl text-center items-center justify-center text-white h-full flex'>
     <p> Your got {Score}/{Questions.length} </p>
    </div>
  )
}

export default Result
