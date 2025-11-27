import { useState } from "react";

function Home() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    setTodos((prev) => [...prev, { id: Date.now(), text: trimmed }]);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAdd();
    }
  };

  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <div>
      <h1>Todo List</h1>
      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
        <input
          type="text"
          placeholder="Nhập việc cần làm..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{ flex: 1, padding: "8px" }}
        />
        <button onClick={handleAdd} style={{ padding: "8px 16px" }}>
          Thêm
        </button>
      </div>

      {todos.length === 0 ? (
        <p>Chưa có việc gì. Hãy thêm 1 việc mới!</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {todos.map((todo) => (
            <li
              key={todo.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px",
                border: "1px solid #ddd",
                borderRadius: "4px",
                marginBottom: "8px",
              }}
            >
              <span>{todo.text}</span>
              <button onClick={() => handleDelete(todo.id)}>Xóa</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Home;
