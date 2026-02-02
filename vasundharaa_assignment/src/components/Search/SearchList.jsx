
import {useState} from "react";
const names = ["React Developer", "Frontend Engineer","Javascript Ninja"];

export default function SearchList() {
    const [q, setQ] = useState("");
    const f=names.filter(n=>n.toLowerCase().includes(q.toLowerCase()));
    return(
        <div>
            <h2>Live Search</h2>
            <input value= {q} onChange={e=>setQ(e.target.value)} />
            <p>Results: {f.length}</p>
            {f.map((n,i)=><div key={i}>{n}</div>)}
        </div>
    );
}
