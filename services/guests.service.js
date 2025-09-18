const repo = require("../repositories/guests.repository");
const { NotFound } = require("../utils/http-errors");

function listGuests() {
  return repo.findAll();
}
function getGuest(id) {
  const g = repo.findById(id);
  if (!g) throw new NotFound(`guest ${id} not found`);
  return g;
}
function createGuest(payload) {
  return repo.create(payload);
}
function updateGuest(id, patch) {
  const g = repo.update(id, patch);
  if (!g) throw new NotFound(`guest ${id} not found`);
  return g;
}
function deleteGuest(id) {
  const ok = repo.remove(id);
  if (!ok) throw new NotFound(`guest ${id} not found`);
  return { message: "guest deleted", id };
}

module.exports = {
  listGuests,
  getGuest,
  createGuest,
  updateGuest,
  deleteGuest,
};
