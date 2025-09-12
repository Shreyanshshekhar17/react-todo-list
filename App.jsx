import { useState } from "react";
import "./App.css";
import Inputcontainer from "./components/Inputcontainer";
import Todocontainer from "./components/Todocontainer";

function App() {
  const [inputVal, setInputVal] = useState("");
  const [todos, setTodos] = useState([]);

  function WriteTodo(e) {
    setInputVal(e.target.value);
  }

  function addtodo() {
    if (inputVal.trim() !== "") {
      setTodos((prevTodos) => [...prevTodos, { text: inputVal, completed: false }]);
      setInputVal("");
    }
  }

  function deleteTodo(index) {
    setTodos((prevTodos) => prevTodos.filter((_, i) => i !== index));
  }

  function toggleComplete(index) {
    setTodos((prevTodos) =>
      prevTodos.map((todo, i) =>
        i === index ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  return (
    <main>
      <h1>To Do List</h1>
      <Inputcontainer
        inputVal={inputVal}
        WriteTodo={WriteTodo}
        addtodo={addtodo}
      />
      <Todocontainer
        todos={todos}
        deleteTodo={deleteTodo}
        toggleComplete={toggleComplete}
      />
    </main>
  );
}

export default App;
