function Inputcontainer({ inputVal, WriteTodo, addtodo }) {
  return (
    <div className="input-container">
      <input
        type="text"
        value={inputVal}
        onChange={WriteTodo}
        placeholder="Enter a task"
      />
      <button className="add-btn" onClick={addtodo}>+</button>
    </div>
  );
}

export default Inputcontainer;

