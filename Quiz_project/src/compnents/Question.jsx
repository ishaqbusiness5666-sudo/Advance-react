import Questions from "../question.json"
import { useState } from 'react'

const Question = ({setIsCompleted,Score,setScore}) => {
    const [index, setindex] = useState(0)
    
    const handleOptionClick = (option) => {
      if (option === Questions[index].answer) {
        setScore(Score + 1);
      }
      if (index<(Questions.length-1)) {
        setindex(index+1)
      }else{
        setIsCompleted(true)
      }
    }
    
  return (
<div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">{Questions[index].question}</h2> <h3>{index}/{Questions.length}</h3>
      <div className='flex flex-col gap-4 my-10' >
      {Questions[index].options.map((items,index)=>{
        return(<button className="bg-gray-700 font-medium text-2xl cursor-pointer active:bg-gray-600 hover:bg-gray-800 text-white p-2 rounded"
          key={index}
          onClick={()=>{
            handleOptionClick(items)
          }} 
          >{items}</button>)
        })}
        </div>
    </div>

)}
export default Question
