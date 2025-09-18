const { readDB, writeDB, nextId } = require("./db");

function findAll() {
  return readDB().bookings;
}
function findById(booking_id) {
  return readDB().bookings.find((b) => b.booking_id === booking_id);
}
function create(data) {
  const db = readDB();
  const booking_id = nextId(db.bookings, "booking_id");
  const newBooking = { booking_id, ...data };
  db.bookings.push(newBooking);
  writeDB(db);
  return newBooking;
}
function update(booking_id, patch) {
  const db = readDB();
  const idx = db.bookings.findIndex((b) => b.booking_id === booking_id);
  if (idx === -1) return null;
  db.bookings[idx] = { ...db.bookings[idx], ...patch };
  writeDB(db);
  return db.bookings[idx];
}
function remove(booking_id) {
  const db = readDB();
  const before = db.bookings.length;
  db.bookings = db.bookings.filter((b) => b.booking_id !== booking_id);
  writeDB(db);
  return db.bookings.length < before;
}

module.exports = { findAll, findById, create, update, remove };
