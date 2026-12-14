import { useEffect } from 'react'
import { useState } from 'react'
import Time from "../timing.json"
const Timer = ({setIsTimeCompleted}) => {
    const [LeftTimer, setLeftTimer] = useState(Time[0].timing)
    const [displayTime, setdisplayTime] = useState('')

    
    //left time logic
   useEffect(()=>{
    let intervalId=setInterval(() => {
        setLeftTimer(prev=>{
            return prev > 0 ? prev - 1 : prev
        }
        )
    }, 1000);
    return ()=>{
        clearInterval(intervalId)
    }
   },[])
   useEffect(()=>{
    if (LeftTimer<=0) {
        setIsTimeCompleted(true)
    }
   },[LeftTimer,setIsTimeCompleted])
   //left time formate
   useEffect(()=>{
    let formate=(`${(Math.floor(LeftTimer/60)).toString().padStart(2,0)} : ${(LeftTimer%60).toString().padStart(2,0)}`)
    setdisplayTime(formate)
   },[LeftTimer])
  return (
    <div className="text-xl font-bold mt-20">⌚Time Life : {displayTime}</div>
  )
}

export default Timer
