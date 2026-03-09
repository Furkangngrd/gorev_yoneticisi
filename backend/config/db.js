const fs = require("fs");
const path = require("path");

/**
 * JSON dosya tabanlı basit veritabanı.
 * MongoDB yerine tasks.json dosyasında veri saklar.
 */

const DB_PATH = path.join(__dirname, "..", "data", "tasks.json");

// data klasörünü oluştur (yoksa)
const dataDir = path.dirname(DB_PATH);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// tasks.json yoksa boş dizi ile oluştur
if (!fs.existsSync(DB_PATH)) {
  fs.writeFileSync(DB_PATH, JSON.stringify([], null, 2), "utf-8");
}

/** Tüm görevleri oku */
const readTasks = () => {
  try {
    const data = fs.readFileSync(DB_PATH, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
};

/** Tüm görevleri dosyaya yaz */
const writeTasks = (tasks) => {
  fs.writeFileSync(DB_PATH, JSON.stringify(tasks, null, 2), "utf-8");
};

module.exports = { readTasks, writeTasks };
