import {useState,useEffect} from 'react'

const Digitalclock = () => {
    const [time,setTime] = useState(new Date())
    useEffect(()=>{
        const interval = setInterval(()=>{
            setTime(new Date())
        },1000);
        return()=>{
            clearInterval(interval)
        }
    },[])

  return (
    <div style={{height:"300px", width:"450px", borderRadius:"10px", boxShadow:"inset -5px 0 10px rgba(241, 234, 234, 0.51)", marginLeft:"350px", marginTop:"150px"}}>
        <h1 style={{marginTop:"100px"}}>Digital Clock</h1>
       <h2>{time.toLocaleTimeString()}</h2>
    </div>
  )
}

export default Digitalclock
