import TaskItem from "./TaskItem";

/**
 * TaskList — Görev listesi bileşeni.
 *
 * Props:
 *  - tasks:    Görev dizisi
 *  - onToggle: Durum değiştirme fonksiyonu
 *  - onDelete: Silme fonksiyonu
 *  - loading:  Yükleme durumu
 */
const TaskList = ({ tasks, onToggle, onDelete, loading }) => {
  // Yükleniyor durumu
  if (loading) {
    return (
      <div className="task-list__loading">
        <div className="task-list__spinner" />
        <p>Görevler yükleniyor...</p>
      </div>
    );
  }

  // Boş liste durumu
  if (!tasks || tasks.length === 0) {
    return (
      <div className="task-list__empty">
        <span className="task-list__empty-icon">📋</span>
        <h3>Henüz görev yok</h3>
        <p>Yukarıdaki formu kullanarak yeni bir görev ekleyin.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TaskList;
