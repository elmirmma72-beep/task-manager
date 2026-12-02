import { useState } from 'react';

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const ok = await onAdd({ title, description });
    if (ok) {
      setTitle('');
      setDescription('');
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label>
        <span>Название</span>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Например, изучить React" required />
      </label>
      <label>
        <span>Описание <small>необязательно</small></span>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Кратко опишите задачу" rows={2} />
      </label>
      <button type="submit">＋ Добавить задачу</button>
    </form>
  );
}
