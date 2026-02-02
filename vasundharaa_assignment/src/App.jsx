
import TodoApp from "./components/Todo/TodoApp";
import UserForm from "./components/Forms/UserForm";
import MultiProgressBar from "./components/Progress/MultiProgressBar";
import CountdownTimer from "./components/Timer/CountdownTimer";
import SearchList from "./components/Search/SearchList";

export default function App() {
  return (
    <div className="container">
      <h1>React Developer Intern Assignment</h1>
      <div className="card"><TodoApp /></div>
      <div className="card"><UserForm /></div>
      <div className="card"><MultiProgressBar /></div>
      <div className="card"><CountdownTimer /></div>
      <div className="card"><SearchList /></div>
    </div>
  );
}
