const express = require("express");
const router = express.Router();
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const {
  taskValidationRules,
  taskUpdateRules,
  validate,
} = require("../middleware/validate");

/**
 * Task API Rotaları
 *
 * GET    /api/tasks       — Tüm görevleri listele (filtreleme destekli)
 * POST   /api/tasks       — Yeni görev oluştur
 * PATCH  /api/tasks/:id   — Görevi güncelle
 * DELETE /api/tasks/:id   — Görevi sil
 */

router
  .route("/")
  .get(getTasks)
  .post(taskValidationRules, validate, createTask);

router
  .route("/:id")
  .patch(taskUpdateRules, validate, updateTask)
  .delete(deleteTask);

module.exports = router;
