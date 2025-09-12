function Todo({ todo, index, deleteTodo, toggleComplete }) {
  return (
    <div className="todo">
      <p className={todo.completed ? "completed" : ""}>{todo.text}</p>
      <div className="action">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(index)}
        />
        <button className="delete-btn" onClick={() => deleteTodo(index)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default Todo;
