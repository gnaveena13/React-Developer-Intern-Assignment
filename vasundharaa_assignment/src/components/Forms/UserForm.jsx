import {useState} from "react";

export default function UserForm() {
    const[data, setData] = useState({ name:"", email:"", id:"", password:""});
    const [submitted, setSubmitted] = useState(null);

    const submit = e => {
        e.preventDefault();
        setSubmitted(data);
    };

    return (
        <form onSubmit={submit}>
            <h2>User Registration Form</h2>
            <input placeholder="Name" onChange={e=>setData({...data,name:e.target.value})} />
            <input placeholder = "Email" onChange={e=>setData({...data,email:e.target.value})} />
            <input placeholder="Student ID" onChange={e=>setData({...data,id:e.target.value})} />
            <input type="password" placeholder="Password" onChange={e=>setData({...data,password:e.target.value})}/>
            <button>Submit</button>
            {submitted && <pre>{JSON.stringify(submitted,null,2)}</pre>}
        </form>
    );
}