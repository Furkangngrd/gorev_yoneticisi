const { body, validationResult } = require("express-validator");

/**
 * Görev oluşturma validasyon kuralları.
 * - title: zorunlu, boş olamaz, max 100 karakter
 * - description: opsiyonel, max 500 karakter
 * - status: opsiyonel, yalnızca "pending" veya "completed"
 */
const taskValidationRules = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Görev başlığı zorunludur")
    .isLength({ max: 100 })
    .withMessage("Başlık en fazla 100 karakter olabilir"),

  body("description")
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage("Açıklama en fazla 500 karakter olabilir"),

  body("status")
    .optional()
    .isIn(["pending", "completed"])
    .withMessage("Durum yalnızca 'pending' veya 'completed' olabilir"),
];

/**
 * Görev güncelleme validasyon kuralları.
 * Tüm alanlar opsiyoneldir (PATCH isteği).
 */
const taskUpdateRules = [
  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Başlık boş olamaz")
    .isLength({ max: 100 })
    .withMessage("Başlık en fazla 100 karakter olabilir"),

  body("description")
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage("Açıklama en fazla 500 karakter olabilir"),

  body("status")
    .optional()
    .isIn(["pending", "completed"])
    .withMessage("Durum yalnızca 'pending' veya 'completed' olabilir"),
];

/**
 * Validasyon sonuçlarını kontrol eden middleware.
 * Hata varsa 400 döner, yoksa bir sonraki middleware'e geçer.
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }

  next();
};

module.exports = { taskValidationRules, taskUpdateRules, validate };
