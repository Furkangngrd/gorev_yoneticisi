const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const taskRoutes = require("./routes/taskRoutes");
const errorHandler = require("./middleware/errorHandler");

// Ortam değişkenlerini yükle
dotenv.config();

// Express uygulamasını oluştur
const app = express();

// ---------- Middleware'ler ----------

// CORS — Frontend'den gelen isteklere izin ver
app.use(cors());

// JSON body parser
app.use(express.json());

// İstek logları (basit request logger)
app.use((req, res, next) => {
  console.log(`📡 ${req.method} ${req.originalUrl}`);
  next();
});

// ---------- Rotalar ----------

// Task API rotaları
app.use("/api/tasks", taskRoutes);

// Ana route — API sağlık kontrolü
app.get("/", (req, res) => {
  res.json({ message: "Task Manager API çalışıyor 🚀" });
});

// ---------- Hata Yakalama ----------

// Merkezi hata yakalama middleware'i (en sonda olmalı)
app.use(errorHandler);

// ---------- Sunucu Başlatma ----------

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Sunucu http://localhost:${PORT} adresinde çalışıyor`);
  console.log(`📁 Veriler data/tasks.json dosyasında saklanıyor`);
});
