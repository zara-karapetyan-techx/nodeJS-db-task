const fs = require("fs");
const path = require("path");
const DB_PATH = path.join(__dirname, "..", "db.json");

function readDB() {
  try {
    const raw = fs.readFileSync(DB_PATH, "utf-8");
    return JSON.parse(raw);
  } catch {
    return { guests: [], rooms: [], bookings: [] };
  }
}
function writeDB(db) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}
function nextId(arr, key) {
  return arr.length ? Math.max(...arr.map((x) => x[key])) + 1 : 1;
}

module.exports = { readDB, writeDB, nextId };
