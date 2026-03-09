import { useState } from "react";

/**
 * TaskForm — Yeni görev ekleme formu bileşeni.
 *
 * Props:
 *  - onAdd: Yeni görev eklendiğinde çağrılacak fonksiyon
 */
const TaskForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /**
   * Form gönderildiğinde çalışır.
   * Validasyon yapar, API'ye gönderir ve formu temizler.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Basit client-side validasyon
    if (!title.trim()) {
      setError("Görev başlığı zorunludur");
      return;
    }

    setLoading(true);
    try {
      await onAdd({ title: title.trim(), description: description.trim() });
      setTitle("");
      setDescription("");
    } catch (err) {
      setError(
        err.response?.data?.errors?.[0]?.message ||
          err.response?.data?.error ||
          "Görev eklenirken bir hata oluştu"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2 className="task-form__title">
        <span className="task-form__icon">✨</span>
        Yeni Görev Ekle
      </h2>

      {error && <div className="task-form__error">{error}</div>}

      <div className="task-form__group">
        <label htmlFor="task-title" className="task-form__label">
          Başlık <span className="required">*</span>
        </label>
        <input
          id="task-title"
          type="text"
          className="task-form__input"
          placeholder="Görev başlığını girin..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={100}
          disabled={loading}
        />
      </div>

      <div className="task-form__group">
        <label htmlFor="task-description" className="task-form__label">
          Açıklama
        </label>
        <textarea
          id="task-description"
          className="task-form__textarea"
          placeholder="Görev açıklamasını girin (opsiyonel)..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={500}
          rows={3}
          disabled={loading}
        />
      </div>

      <button
        type="submit"
        className="task-form__button"
        disabled={loading || !title.trim()}
      >
        {loading ? (
          <span className="task-form__spinner" />
        ) : (
          <>
            <span>➕</span> Görev Ekle
          </>
        )}
      </button>
    </form>
  );
};

export default TaskForm;
