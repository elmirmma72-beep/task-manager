import { useEffect, useState } from 'react';
import { getTasks, createTask, updateTaskStatus, deleteTask } from './api.js';
import TaskForm from './components/TaskForm.jsx';
import TaskTable from './components/TaskTable.jsx';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getTasks().then(setTasks).catch((e) => setError(e.message));
  }, []);

  async function addTask(task) {
    try {
      const created = await createTask(task);
      setTasks((current) => [created, ...current]);
      setError('');
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  }

  async function changeStatus(id, status) {
    try {
      const updated = await updateTaskStatus(id, status);
      setTasks((current) => current.map((task) => task.id === id ? updated : task));
      setError('');
    } catch (e) {
      setError(e.message);
    }
  }

  async function removeTask(id) {
    try {
      await deleteTask(id);
      setTasks((current) => current.filter((task) => task.id !== id));
      setError('');
    } catch (e) {
      setError(e.message);
    }
  }

  const completed = tasks.filter((task) => task.status === 'done').length;
  const active = tasks.length - completed;

  return (
    <main className="container">
      <header className="page-header">
        <div>
          <p className="eyebrow">ПЛАНИРОВАНИЕ</p>
          <h1>Мои задачи</h1>
        </div>
        <div className="task-counter">
          <span className="counter-number">{tasks.length}</span>
          <span className="counter-label">всего задач</span>
        </div>
      </header>

      <section className="overview" aria-label="Сводка по задачам">
        <div className="overview-item">
          <span className="overview-dot dot-active" />
          <span className="overview-label">Активные</span>
          <strong>{active}</strong>
        </div>
        <div className="overview-item">
          <span className="overview-dot dot-done" />
          <span className="overview-label">Выполнено</span>
          <strong>{completed}</strong>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <h2>Новая задача</h2>
          </div>
        </div>
        <TaskForm onAdd={addTask} />
      </section>

      {error && <p className="error" role="alert">{error}</p>}

      <section className="section task-list-section">
        <div className="section-heading">
          <div>
            <h2>Список задач</h2>
          </div>
          <span className="list-count">{tasks.length} шт.</span>
        </div>
        <TaskTable tasks={tasks} onChangeStatus={changeStatus} onDelete={removeTask} />
      </section>
    </main>
  );
}
