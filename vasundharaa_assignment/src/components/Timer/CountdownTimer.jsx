import { useEffect, useState } from "react";

export default function CountdownTimer() {
    const [time, setTime] = useState(10000);
    const [run, setRun] = useState(false);

    useEffect(()=> {
        if(!run) return;
        const id=setInterval(()=>setTime(t=>Math.max(0, t-10)),10);
        return()=>clearInterval(id);
    },[run]);

    return (
        <div>
            <h2>Countdown Timer</h2>
            <p>{(time/1000).toFixed(2)}</p>
            <button onClick={()=>setRun(true)}> Start</button>
            <button onClick={()=>setRun(false)}>Pause</button>
            <button onClick={()=>{setTime(10000);setRun(false)}}>Reset</button>
        </div>
    );
    
}

