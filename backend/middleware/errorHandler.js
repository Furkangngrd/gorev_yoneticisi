/**
 * Merkezi hata yakalama middleware'i.
 *
 * Express'te next(error) ile gönderilen tüm hatalar burada yakalanır.
 * Mongoose validasyon hataları, cast hataları ve genel hatalar ele alınır.
 */
const errorHandler = (err, req, res, next) => {
  console.error(`❌ Hata: ${err.message}`);

  // Mongoose validasyon hatası
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      error: "Validasyon hatası",
      details: messages,
    });
  }

  // Mongoose geçersiz ObjectId hatası
  if (err.name === "CastError" && err.kind === "ObjectId") {
    return res.status(400).json({
      success: false,
      error: "Geçersiz ID formatı",
    });
  }

  // Genel sunucu hatası
  res.status(err.statusCode || 500).json({
    success: false,
    error: err.message || "Sunucu hatası",
  });
};

module.exports = errorHandler;
