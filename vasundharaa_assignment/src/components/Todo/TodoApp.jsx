
import { useState }  from "react";
import useLocalStorage from "../../hooks/useLocalStorage";

export default function TodoApp() {
    const [tasks, setTasks] = useLocalStorage("tasks",[]);
    const [text, setText] = useState("");
    const [filter, setFilter] = useState("all");

    const addTask = () => {
        if (!text.trim()) return;
        setTasks([...tasks, { id: Date.now(), text, completed: false}]);
        setText("");

    };
    const filtered = tasks.filter(t =>
        filter === "all" ? true : filter === "active" ? !t.completed: t.completed

    );

    return (
        <div>
            <h2>Todo App</h2>
            <input value={text} onChange={e=>setText(e.target.value)} />
            <button onClick ={addTask}> Add Task</button>
            <div>
                <button onClick={()=>setFilter("all")}>All</button>
                <button onClick= {()=>setFilter("active")}>Active</button>
                <button onClick ={()=>setFilter("completed")}>completed</button>
            </div>
            {filtered.map(t => (
                <div key={t.id}>
                    <input type="checkbox" checked={t.completed}
                      onChange={()=> setTasks(tasks.map(X=>X.id===t.id?{...X,completed:!X.completed}:X))} />
                    {t.text}
                </div>
            ))}
        </div>
    );
}