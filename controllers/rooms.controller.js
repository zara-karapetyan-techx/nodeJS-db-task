const service = require("../services/rooms.service");

async function list(req, res) {
  res.json(service.listRooms());
}
async function get(req, res) {
  res.json(service.getRoom(Number(req.params.id)));
}
async function create(req, res) {
  res.status(201).json(service.createRoom(req.body));
}
async function update(req, res) {
  res.json(service.updateRoom(Number(req.params.id), req.body));
}
async function remove(req, res) {
  res.json(service.deleteRoom(Number(req.params.id)));
}

module.exports = { list, get, create, update, remove };
