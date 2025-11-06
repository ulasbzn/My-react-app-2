import { useState } from 'react';

export default function TodoForm({ onAdd }) {
  const [value, setValue] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const text = value.trim();
    if (!text) return;
    onAdd && onAdd(text);
    setValue('');
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 12 }}>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Add a new todo"
        aria-label="New todo"
      />
      <button type="submit" style={{ marginLeft: 8 }}>
        Add
      </button>
    </form>
  );
}
