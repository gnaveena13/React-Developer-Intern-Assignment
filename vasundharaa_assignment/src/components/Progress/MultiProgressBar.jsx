import {useState} from "react";

export default function MultiProgressBar() {
    const [values, setValues] = useState([50, 75]);
    const avg = values.reduce((a,b)=>a+b,0)/values.length;

    return (
        <div>
            <h2>Progress Tracker</h2>
            <div style={{background:"#add,",height:"20px"}}>
                <div style={{width:avg+"%", background:"green",height:"20px"}}></div>
            </div>
            {values.map((v,i)=>(
                <input key={i} type="number" value={v} 
                  onChange={e=>{
                    const copy =[...values]; copy[i]=+e.target.value; setValues(copy);
                  }} />
            ))}
        </div>
    );

}