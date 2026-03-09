import axios from "axios";

/**
 * Axios API instance — tüm istekler için temel yapılandırma.
 * Vite proxy ayarı sayesinde /api istekleri backend'e yönlendirilir.
 */
const api = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Tüm görevleri getir.
 * @param {string} [status] - Filtreleme: "pending", "completed" veya undefined (tümü)
 * @returns {Promise<Array>} Görev listesi
 */
export const fetchTasks = async (status) => {
  const params = {};
  if (status) params.status = status;
  const response = await api.get("/tasks", { params });
  return response.data.data;
};

/**
 * Yeni görev oluştur.
 * @param {{ title: string, description?: string }} taskData
 * @returns {Promise<Object>} Oluşturulan görev
 */
export const createTask = async (taskData) => {
  const response = await api.post("/tasks", taskData);
  return response.data.data;
};

/**
 * Görevi güncelle (durum veya içerik).
 * @param {string} id - Görev ID
 * @param {Object} updateData - Güncellenecek alanlar
 * @returns {Promise<Object>} Güncellenen görev
 */
export const updateTask = async (id, updateData) => {
  const response = await api.patch(`/tasks/${id}`, updateData);
  return response.data.data;
};

/**
 * Görevi sil.
 * @param {string} id - Görev ID
 * @returns {Promise<void>}
 */
export const deleteTask = async (id) => {
  await api.delete(`/tasks/${id}`);
};

export default api;
