const statusNames = {
  new: 'Новая',
  in_progress: 'В работе',
  done: 'Выполнена',
};

export default function TaskTable({ tasks, onChangeStatus, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon" aria-hidden="true">✓</div>
        <strong>Пока нет задач</strong>
        <p>Добавьте первую задачу выше — она появится здесь.</p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Название</th>
            <th>Описание</th>
            <th>Статус</th>
            <th>Создана</th>
            <th><span className="visually-hidden">Действия</span></th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td className={`task-title ${task.status === 'done' ? 'done' : ''}`}>{task.title}</td>
              <td className="task-description">{task.description || '—'}</td>
              <td>
                <select className={`status-select status-${task.status}`} value={task.status}
                  onChange={(e) => onChangeStatus(task.id, e.target.value)}
                  aria-label={`Статус задачи: ${task.title}`}>
                  {Object.keys(statusNames).map((status) => (
                    <option key={status} value={status}>{statusNames[status]}</option>
                  ))}
                </select>
              </td>
              <td className="date-cell">{new Date(task.created_at).toLocaleString('ru-RU')}</td>
              <td className="action-cell">
                <button className="danger" onClick={() => onDelete(task.id)} aria-label={`Удалить задачу: ${task.title}`}>Удалить</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
