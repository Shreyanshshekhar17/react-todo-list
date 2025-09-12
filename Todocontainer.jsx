import Todo from "./Todo";

function Todocontainer({ todos, deleteTodo, toggleComplete }) {
  return (
    <div className="container">
      {todos.length === 0 ? (
        <p>No tasks yet</p>
      ) : (
        todos.map((todo, index) => (
          <Todo
            key={index}
            todo={todo}
            index={index}
            deleteTodo={deleteTodo}
            toggleComplete={toggleComplete}
          />
        ))
      )}
    </div>
  );
}

export default Todocontainer;
