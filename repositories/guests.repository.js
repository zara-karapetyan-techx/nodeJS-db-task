const { readDB, writeDB, nextId } = require("./db");

function findAll() {
  return readDB().guests;
}
function findById(guest_id) {
  return readDB().guests.find((g) => g.guest_id === guest_id);
}
function create(data) {
  const db = readDB();
  const guest_id = nextId(db.guests, "guest_id");
  const newGuest = { guest_id, ...data };
  db.guests.push(newGuest);
  writeDB(db);
  return newGuest;
}
function update(guest_id, patch) {
  const db = readDB();
  const idx = db.guests.findIndex((g) => g.guest_id === guest_id);
  if (idx === -1) return null;
  db.guests[idx] = { ...db.guests[idx], ...patch };
  writeDB(db);
  return db.guests[idx];
}
function remove(guest_id) {
  const db = readDB();
  const before = db.guests.length;
  db.guests = db.guests.filter((g) => g.guest_id !== guest_id);
  writeDB(db);
  return db.guests.length < before;
}

module.exports = { findAll, findById, create, update, remove };
