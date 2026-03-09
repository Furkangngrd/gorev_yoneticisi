import { useState } from "react";

/**
 * TaskItem — Tek bir görev kartı bileşeni.
 *
 * Props:
 *  - task:         Görev nesnesi { _id, title, description, status, createdAt }
 *  - onToggle:     Durum değiştirme fonksiyonu (pending ↔ completed)
 *  - onDelete:     Silme fonksiyonu
 */
const TaskItem = ({ task, onToggle, onDelete }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isToggling, setIsToggling] = useState(false);

  /** Görev durumunu değiştir (pending ↔ completed) */
  const handleToggle = async () => {
    setIsToggling(true);
    try {
      const newStatus = task.status === "pending" ? "completed" : "pending";
      await onToggle(task._id, newStatus);
    } finally {
      setIsToggling(false);
    }
  };

  /** Görevi sil */
  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDelete(task._id);
    } catch {
      setIsDeleting(false);
    }
  };

  /** Tarihi insana okunabilir formata çevir */
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const isCompleted = task.status === "completed";

  return (
    <div className={`task-item ${isCompleted ? "task-item--completed" : ""} ${isDeleting ? "task-item--deleting" : ""}`}>
      {/* Sol taraf: Durum toggle + içerik */}
      <div className="task-item__content">
        <button
          className={`task-item__checkbox ${isCompleted ? "task-item__checkbox--checked" : ""}`}
          onClick={handleToggle}
          disabled={isToggling}
          title={isCompleted ? "Bekliyor olarak işaretle" : "Tamamlandı olarak işaretle"}
        >
          {isToggling ? (
            <span className="task-item__spinner" />
          ) : isCompleted ? (
            "✓"
          ) : (
            ""
          )}
        </button>

        <div className="task-item__info">
          <h3 className={`task-item__title ${isCompleted ? "task-item__title--done" : ""}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className="task-item__description">{task.description}</p>
          )}
          <span className="task-item__date">
            📅 {formatDate(task.createdAt)}
          </span>
        </div>
      </div>

      {/* Sağ taraf: Durum badge + sil */}
      <div className="task-item__actions">
        <span className={`task-item__badge ${isCompleted ? "task-item__badge--completed" : "task-item__badge--pending"}`}>
          {isCompleted ? "✅ Tamamlandı" : "⏳ Bekliyor"}
        </span>
        <button
          className="task-item__delete"
          onClick={handleDelete}
          disabled={isDeleting}
          title="Görevi sil"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
