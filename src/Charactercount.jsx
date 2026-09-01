import  {useEffect,useState} from "react"
 
function characterCount(){
    const [text, setText]=useState("")
    useEffect(()=>{
        document.title=`Typing...(${text.length})`
    },[text])
    return (
        <div>
            <h1>Live Counter</h1>
            <textarea rows={4} cols={50} placeholder="Type here..." value={text} onChange={(e)=>setText(e.target.value)}></textarea>
            <h2>Characters : {text.length}</h2>
        </div>
    )
}
export default characterCount