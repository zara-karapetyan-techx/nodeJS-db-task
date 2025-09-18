const repo = require("../repositories/rooms.repository");
const { NotFound } = require("../utils/http-errors");

function listRooms() {
  return repo.findAll();
}
function getRoom(id) {
  const r = repo.findById(id);
  if (!r) throw new NotFound(`room ${id} not found`);
  return r;
}
function createRoom(payload) {
  return repo.create(payload);
}
function updateRoom(id, patch) {
  const r = repo.update(id, patch);
  if (!r) throw new NotFound(`room ${id} not found`);
  return r;
}
function deleteRoom(id) {
  const ok = repo.remove(id);
  if (!ok) throw new NotFound(`room ${id} not found`);
  return { message: "room deleted", id };
}

module.exports = { listRooms, getRoom, createRoom, updateRoom, deleteRoom };
