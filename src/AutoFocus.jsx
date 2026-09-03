import React, {useRef , useState} from 'react'

const AutoFocus = () => {
    const inputref = useRef(null)
    const [text,setText]= useState("")
    
    function handleClear(){
        setText(" ")
        inputref.current.focus()
    }
  return (
    <div>
       <input value={text} onChange={(e)=>setText(e.target.value)} ref={inputref} type='text' placeholder='enter text'/>
       <button onClick={handleClear}>Clear</button>
    </div>
  )
}

export default AutoFocus
