const service = require("../services/bookings.service");

async function list(req, res) {
  res.json(service.listBookings());
}
async function get(req, res) {
  res.json(service.getBooking(Number(req.params.id)));
}
async function create(req, res) {
  res.status(201).json(service.createBooking(req.body));
}
async function update(req, res) {
  res.json(service.updateBooking(Number(req.params.id), req.body));
}
async function remove(req, res) {
  res.json(service.deleteBooking(Number(req.params.id)));
}

module.exports = { list, get, create, update, remove };
