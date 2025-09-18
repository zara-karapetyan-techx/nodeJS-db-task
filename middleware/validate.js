const { BadRequest } = require("../utils/http-errors");
const { VALID_ROOM_STATUS } = require("../models/room.model");
const { VALID_BOOKING_STATUS } = require("../models/booking.model");

function validateIdParam(req, _res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0)
    throw new BadRequest("id must be a positive integer");
  next();
}

function validateGuestCreate(req, _res, next) {
  const { first_name, last_name, email } = req.body || {};
  if (!first_name || !last_name || !email)
    throw new BadRequest("first_name, last_name, email are required");
  next();
}
function validateGuestPatch(_req, _res, next) {
  next();
}

function validateRoomCreate(req, _res, next) {
  const { room_number, floor, status } = req.body || {};
  if (room_number == null || floor == null || !status) {
    throw new BadRequest("room_number, floor, status are required");
  }
  if (!VALID_ROOM_STATUS.includes(String(status))) {
    throw new BadRequest(
      `status must be one of ${JSON.stringify(VALID_ROOM_STATUS)}`
    );
  }
  next();
}
function validateRoomPatch(req, _res, next) {
  const { status } = req.body || {};
  if (status && !VALID_ROOM_STATUS.includes(String(status))) {
    throw new BadRequest(
      `status must be one of ${JSON.stringify(VALID_ROOM_STATUS)}`
    );
  }
  next();
}

function validateBookingCreate(req, _res, next) {
  const { guest_id, room_id, check_in_date, check_out_date, num_guests } =
    req.body || {};
  if (
    guest_id == null ||
    room_id == null ||
    !check_in_date ||
    !check_out_date ||
    num_guests == null
  ) {
    throw new BadRequest(
      "guest_id, room_id, check_in_date, check_out_date, num_guests are required"
    );
  }
  if (!(Number(num_guests) > 0))
    throw new BadRequest("num_guests must be a positive number");
  next();
}
function validateBookingPatch(req, _res, next) {
  const { num_guests, status } = req.body || {};
  if (num_guests != null && !(Number(num_guests) > 0)) {
    throw new BadRequest("num_guests must be a positive number");
  }
  if (status && !VALID_BOOKING_STATUS.includes(String(status))) {
    throw new BadRequest(
      `status must be one of ${JSON.stringify(VALID_BOOKING_STATUS)}`
    );
  }
  next();
}

module.exports = {
  validateIdParam,
  validateGuestCreate,
  validateGuestPatch,
  validateRoomCreate,
  validateRoomPatch,
  validateBookingCreate,
  validateBookingPatch,
};
