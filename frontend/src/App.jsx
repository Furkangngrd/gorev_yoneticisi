import { useState, useEffect, useCallback } from "react";
import { fetchTasks, createTask, updateTask, deleteTask } from "./services/api";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";

/**
 * App — Ana uygulama bileşeni.
 *
 * Tüm state yönetimi ve API çağrıları burada yapılır.
 * Alt bileşenlere prop olarak aktarılır.
 */
const App = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  /**
   * Görevleri API'den yükle.
   * Filtre değiştikçe yeniden çağrılır.
   */
  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const status = filter === "all" ? undefined : filter;
      const data = await fetchTasks(status);
      setTasks(data);
    } catch (error) {
      console.error("Görevler yüklenirken hata:", error);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  // Filtre değiştiğinde görevleri yeniden yükle
  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  /**
   * Yeni görev ekle.
   * Başarılı olursa listeyi günceller.
   */
  const handleAddTask = async (taskData) => {
    const newTask = await createTask(taskData);
    // Eğer aktif filtre "completed" ise ve yeni görev "pending" ise listeye ekleme
    if (filter === "completed") {
      return;
    }
    setTasks((prev) => [newTask, ...prev]);
  };

  /**
   * Görev durumunu değiştir (pending ↔ completed).
   */
  const handleToggle = async (id, newStatus) => {
    const updated = await updateTask(id, { status: newStatus });
    // Filtre aktifse ve yeni durum filtreye uymuyorsa listeden çıkar
    if (filter !== "all" && updated.status !== filter) {
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } else {
      setTasks((prev) =>
        prev.map((t) => (t._id === id ? updated : t))
      );
    }
  };

  /**
   * Görevi sil.
   */
  const handleDelete = async (id) => {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  /**
   * Filtreyi değiştir.
   */
  const handleFilter = (newFilter) => {
    setFilter(newFilter);
  };

  /**
   * Görev sayılarını hesapla (FilterBar için).
   * Not: Filtre aktifken sadece filtrelenmiş sayıyı gösterebiliyoruz.
   */
  const counts = {
    all: filter === "all" ? tasks.length : "—",
    pending:
      filter === "pending"
        ? tasks.length
        : filter === "all"
          ? tasks.filter((t) => t.status === "pending").length
          : "—",
    completed:
      filter === "completed"
        ? tasks.length
        : filter === "all"
          ? tasks.filter((t) => t.status === "completed").length
          : "—",
  };

  return (
    <div className="app">
      {/* Arka plan efektleri */}
      <div className="app__bg">
        <div className="app__bg-orb app__bg-orb--1" />
        <div className="app__bg-orb app__bg-orb--2" />
        <div className="app__bg-orb app__bg-orb--3" />
      </div>

      <div className="app__container">
        {/* Başlık */}
        <header className="app__header">
          <h1 className="app__title">
            <span className="app__logo">📝</span>
            Görev Yöneticisi
          </h1>
          <p className="app__subtitle">
            Görevlerinizi kolayca yönetin, takip edin ve tamamlayın.
          </p>
        </header>

        {/* Görev ekleme formu */}
        <TaskForm onAdd={handleAddTask} />

        {/* Filtreleme çubuğu */}
        <FilterBar filter={filter} onFilter={handleFilter} counts={counts} />

        {/* Görev listesi */}
        <TaskList
          tasks={tasks}
          onToggle={handleToggle}
          onDelete={handleDelete}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default App;
