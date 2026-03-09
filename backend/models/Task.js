const mongoose = require("mongoose");

/**
 * Task (Görev) Mongoose Şeması
 *
 * Alanlar:
 *  - title:       Görev başlığı (zorunlu, 1-100 karakter)
 *  - description: Görev açıklaması (opsiyonel, max 500 karakter)
 *  - status:      Görev durumu — "pending" veya "completed"
 *  - createdAt:   Oluşturulma tarihi (otomatik)
 */
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Görev başlığı zorunludur"],
      trim: true,
      minlength: [1, "Başlık en az 1 karakter olmalıdır"],
      maxlength: [100, "Başlık en fazla 100 karakter olabilir"],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Açıklama en fazla 500 karakter olabilir"],
      default: "",
    },
    status: {
      type: String,
      enum: {
        values: ["pending", "completed"],
        message: "Durum yalnızca 'pending' veya 'completed' olabilir",
      },
      default: "pending",
    },
  },
  {
    // createdAt ve updatedAt alanlarını otomatik ekler
    timestamps: true,
  }
);

module.exports = mongoose.model("Task", taskSchema);
