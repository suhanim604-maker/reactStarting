import React from 'react'
import { useState, useRef } from 'react'
import './StopWatch.css'
const StopWatch = () => {
    const [ time, seTime] =useState(0);
    const intervalRef= useRef(null)
    const handleStart=()=>{
         if(intervalRef.current!==null)return
         intervalRef.current = setInterval(()=>{
            seTime((prev)=>prev+1)
         },1000)
    }
    const handleStop=()=>{
        clearInterval(intervalRef.current)
        intervalRef.current=null;
    }
    const handleReset=()=>{
        clearInterval(intervalRef.current)
        intervalRef.current=null;
        seTime(0)
    }

    const formateTime=()=>{
        const hours = Math.floor(time/3600);
        const minutes = Math.floor((time%3600)/60);
        const seconds = time%60
        return `${String(hours).padStart(2,"0")} : ${String(minutes).padStart(2,"0")}: ${String(seconds).padStart(2,"0")}`

    }
  return (
    <div className='stopwatch'>
       <h1>React Stopwatch</h1>
       <h2>{formateTime()}</h2>
       <div className='buttons'>
           <button onClick={handleStart}>Start</button>
            <button onClick={handleStop}>Stop</button>
            <button onClick={handleReset}>Reset</button>
       </div>
    </div>
  )
}

export default StopWatch
