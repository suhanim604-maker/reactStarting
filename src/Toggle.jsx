// import './App.css'
// import {useEffect, useState} from 'react'

// const Toggle = () => {
//     const [isDark,setDark]=useState(false)
//     useEffect(()=>{
//         document.body.className=isDark?"dark":"light";
//   },[isDark]
//     )

//   return (
//     <div className='container'>
//        <button onClick={()=>setDark(!isDark)} style={{background:"blue", color:"white", margin:"20px", border:"none"}}>toggle</button>
       
//        {isDark?"Light Mode" : "Dark Mode"}
//        <h1 style={{color:"gray"}}>Theme Toggle</h1>
//        <p style={{fontSize:"18px"}}>Current Theme : {isDark?"Dark":"Light"}</p>
//     </div>
//   )
// }



// const Toggle = () => {
//     const [count,setCount]=useState(0)
//     const [step, setStep]=useState(false)
    
//     function handleLike(){ 
//     setStep(prev=>!prev)
//     step?setCount(count-1):setCount(count+1)
//   }

//   return (
//     <div>
//       <h1 style={{marginTop:"100px"}}>Check is liked or not :</h1>
//         <button onClick={handleLike}>{count}</button>
//        <button onClick={handleLike}>{step?"Liked":"Like"}</button>

//     </div>
//   )
// }

// export default Toggle



