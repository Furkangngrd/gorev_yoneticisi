const { v4: uuidv4 } = require("uuid");
const { readTasks, writeTasks } = require("../config/db");

/**
 * @desc    Tüm görevleri getir (filtreleme destekli)
 * @route   GET /api/tasks
 * @query   status=pending|completed (opsiyonel)
 */
const getTasks = (req, res, next) => {
  try {
    let tasks = readTasks();

    // Filtreleme: query parametresinde status varsa filtrele
    if (req.query.status && ["pending", "completed"].includes(req.query.status)) {
      tasks = tasks.filter((t) => t.status === req.query.status);
    }

    // Yeniden eskiye sıralama
    tasks.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Yeni görev oluştur
 * @route   POST /api/tasks
 * @body    { title, description?, status? }
 */
const createTask = (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    const task = {
      _id: uuidv4(),
      title: title.trim(),
      description: description ? description.trim() : "",
      status: status || "pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const tasks = readTasks();
    tasks.push(task);
    writeTasks(tasks);

    res.status(201).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Görevi güncelle (başlık, açıklama veya durum)
 * @route   PATCH /api/tasks/:id
 * @body    { title?, description?, status? }
 */
const updateTask = (req, res, next) => {
  try {
    const tasks = readTasks();
    const index = tasks.findIndex((t) => t._id === req.params.id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        error: "Görev bulunamadı",
      });
    }

    // Sadece gönderilen alanları güncelle
    const { title, description, status } = req.body;
    if (title !== undefined) tasks[index].title = title.trim();
    if (description !== undefined) tasks[index].description = description.trim();
    if (status !== undefined) tasks[index].status = status;
    tasks[index].updatedAt = new Date().toISOString();

    writeTasks(tasks);

    res.status(200).json({
      success: true,
      data: tasks[index],
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Görevi sil
 * @route   DELETE /api/tasks/:id
 */
const deleteTask = (req, res, next) => {
  try {
    const tasks = readTasks();
    const index = tasks.findIndex((t) => t._id === req.params.id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        error: "Görev bulunamadı",
      });
    }

    tasks.splice(index, 1);
    writeTasks(tasks);

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
