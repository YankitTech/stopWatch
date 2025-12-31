import { useState, useEffect } from "react"

export default function StopWatch (){
    const [count, setCount] = useState(1)
    const [isCounting, setIsCounting] = useState(false)
    useEffect(()=>{
        if(!isCounting) return

        const invterval = setInterval(()=>{
            setCount(prev => prev + 1 )

        },1000)
        return()=>{
            clearInterval(invterval)
        }
    },[isCounting]) 

    return (
    <>
        <div className="wrapper">
            <h1>This is stop watch</h1>
            <h3>{count}</h3>
            <button onClick={()=>setIsCounting(prev => !prev)}>{isCounting ? "Stop" : "Start"}</button>
            <button onClick={()=>setCount(0)}>Reset</button>
        </div>
    
    </>
    )
}