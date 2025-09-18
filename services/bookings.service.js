const bookingsRepo = require("../repositories/bookings.repository");
const guestsRepo = require("../repositories/guests.repository");
const roomsRepo = require("../repositories/rooms.repository");
const { BadRequest, NotFound, Conflict } = require("../utils/http-errors");
const { VALID_BOOKING_STATUS } = require("../models/booking.model");

const isValidISO = (s) => typeof s === "string" && !isNaN(Date.parse(s));
const toDate = (s) => new Date(s);

function assertDates(inStr, outStr) {
  if (!isValidISO(inStr) || !isValidISO(outStr)) {
    throw new BadRequest(
      "check_in_date and check_out_date must be valid ISO dates (YYYY-MM-DD)"
    );
  }
  const inD = toDate(inStr),
    outD = toDate(outStr);
  if (!(outD > inD))
    throw new BadRequest("check_out_date must be after check_in_date");
  return { inD, outD };
}

function assertRoomAvailability(
  room_id,
  check_in_date,
  check_out_date,
  ignoreBookingId = null
) {
  const all = bookingsRepo.findAll();
  const start = new Date(check_in_date).getTime();
  const end = new Date(check_out_date).getTime();
  const overlaps = all.some((b) => {
    if (ignoreBookingId && b.booking_id === ignoreBookingId) return false;
    if (b.room_id !== room_id) return false;
    if (b.status === "canceled") return false;
    const s = new Date(b.check_in_date).getTime();
    const e = new Date(b.check_out_date).getTime();
    return start < e && end > s;
  });
  if (overlaps)
    throw new Conflict("room is not available for the selected dates");
}

function listBookings() {
  return bookingsRepo.findAll();
}

function getBooking(id) {
  const b = bookingsRepo.findById(id);
  if (!b) throw new NotFound(`booking ${id} not found`);
  return b;
}

function createBooking(payload) {
  const {
    guest_id,
    room_id,
    check_in_date,
    check_out_date,
    num_guests,
    status,
  } = payload;

  if (!guestsRepo.findById(Number(guest_id)))
    throw new BadRequest(`guest_id ${guest_id} does not exist`);
  if (!roomsRepo.findById(Number(room_id)))
    throw new BadRequest(`room_id ${room_id} does not exist`);

  assertDates(check_in_date, check_out_date);
  assertRoomAvailability(Number(room_id), check_in_date, check_out_date, null);

  const st = status || "reserved";
  if (!VALID_BOOKING_STATUS.includes(st))
    throw new BadRequest(
      `status must be one of ${JSON.stringify(VALID_BOOKING_STATUS)}`
    );

  return bookingsRepo.create({
    guest_id: Number(guest_id),
    room_id: Number(room_id),
    check_in_date,
    check_out_date,
    num_guests: Number(num_guests),
    status: st,
  });
}

function updateBooking(id, patch) {
  const current = bookingsRepo.findById(id);
  if (!current) throw new NotFound(`booking ${id} not found`);

  let next = { ...current, ...patch };

  if (patch.check_in_date || patch.check_out_date) {
    const cin = patch.check_in_date || current.check_in_date;
    const cout = patch.check_out_date || current.check_out_date;
    assertDates(cin, cout);
    const rid = Number(patch.room_id || current.room_id);
    assertRoomAvailability(rid, cin, cout, id);
    next.check_in_date = cin;
    next.check_out_date = cout;
  }

  if (patch.status) {
    const allowed = {
      reserved: ["checked_in", "canceled"],
      checked_in: ["checked_out"],
      checked_out: [],
      canceled: [],
    };
    const from = current.status || "reserved";
    const to = patch.status;
    if (!allowed[from]?.includes(to)) {
      throw new Conflict(`invalid status transition ${from} -> ${to}`);
    }
  }

  if (patch.guest_id != null && !guestsRepo.findById(Number(patch.guest_id))) {
    throw new BadRequest(`guest_id ${patch.guest_id} does not exist`);
  }
  if (patch.room_id != null && !roomsRepo.findById(Number(patch.room_id))) {
    throw new BadRequest(`room_id ${patch.room_id} does not exist`);
  }

  const updated = bookingsRepo.update(id, {
    ...patch,
    guest_id:
      patch.guest_id != null ? Number(patch.guest_id) : current.guest_id,
    room_id: patch.room_id != null ? Number(patch.room_id) : current.room_id,
    num_guests:
      patch.num_guests != null ? Number(patch.num_guests) : current.num_guests,
  });
  return updated;
}

function deleteBooking(id) {
  const ok = bookingsRepo.remove(id);
  if (!ok) throw new NotFound(`booking ${id} not found`);
  return { message: "booking deleted", id };
}

module.exports = {
  listBookings,
  getBooking,
  createBooking,
  updateBooking,
  deleteBooking,
};
