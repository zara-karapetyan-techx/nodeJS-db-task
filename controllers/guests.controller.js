const service = require("../services/guests.service");

async function list(req, res) {
  res.json(service.listGuests());
}
async function get(req, res) {
  res.json(service.getGuest(Number(req.params.id)));
}
async function create(req, res) {
  res.status(201).json(service.createGuest(req.body));
}
async function update(req, res) {
  res.json(service.updateGuest(Number(req.params.id), req.body));
}
async function remove(req, res) {
  res.json(service.deleteGuest(Number(req.params.id)));
}

module.exports = { list, get, create, update, remove };
