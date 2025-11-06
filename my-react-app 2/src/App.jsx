import { useState } from "react";
import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm";

function App() {
  const initialTodos = [
    { id: 1, text: "Learn React", isCompleted: false },
    { id: 2, text: "Read a book", isCompleted: false },
    { id: 3, text: "Go for a walk", isCompleted: false }
  ];

  const [todos, setTodos] = useState(initialTodos);
  const [filter, setFilter] = useState('all');

  let filteredTodos;
  switch (filter) {
    case 'active':
      filteredTodos = todos.filter((todo) => !todo.isCompleted);
      break;
    case 'completed':
      filteredTodos = todos.filter((todo) => todo.isCompleted);
      break;
    case 'all':
    default:
      filteredTodos = todos.slice(); 
      break;
  }

  function addTodo(todoText) {
    const text = (todoText || "").trim();
    if (!text) return null;

    const newTodo = { id: Date.now(), text, isCompleted: false };
    setTodos([...todos, newTodo]);
    return newTodo;
  }

  function toggleTodo(idToToggle) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === idToToggle ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  }

  function deleteTodo(idToDelete) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== idToDelete));
  }

  return (
    <div>
      <h1>My Todo List</h1>
      <TodoForm onAdd={addTodo} />

      <div style={{ marginBottom: 12 }}>
        <button
          onClick={() => setFilter('all')}
          style={{ fontWeight: filter === 'all' ? 'bold' : 'normal' }}
        >
          All
        </button>
        <button
          onClick={() => setFilter('active')}
          style={{ marginLeft: 8, fontWeight: filter === 'active' ? 'bold' : 'normal' }}
        >
          Active
        </button>
        <button
          onClick={() => setFilter('completed')}
          style={{ marginLeft: 8, fontWeight: filter === 'completed' ? 'bold' : 'normal' }}
        >
          Completed
        </button>
      </div>

      <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  );
}

export default App;
