const { readDB, writeDB, nextId } = require("./db");

function findAll() {
  return readDB().rooms;
}
function findById(room_id) {
  return readDB().rooms.find((r) => r.room_id === room_id);
}
function create(data) {
  const db = readDB();
  const room_id = nextId(db.rooms, "room_id");
  const newRoom = { room_id, ...data };
  db.rooms.push(newRoom);
  writeDB(db);
  return newRoom;
}
function update(room_id, patch) {
  const db = readDB();
  const idx = db.rooms.findIndex((r) => r.room_id === room_id);
  if (idx === -1) return null;
  db.rooms[idx] = { ...db.rooms[idx], ...patch };
  writeDB(db);
  return db.rooms[idx];
}
function remove(room_id) {
  const db = readDB();
  const before = db.rooms.length;
  db.rooms = db.rooms.filter((r) => r.room_id !== room_id);
  writeDB(db);
  return db.rooms.length < before;
}

module.exports = { findAll, findById, create, update, remove };
