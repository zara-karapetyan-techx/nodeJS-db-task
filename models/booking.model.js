/**
 * Booking DTO
 * { booking_id, guest_id, room_id, check_in_date, check_out_date, num_guests, status }
 */
const VALID_BOOKING_STATUS = [
  "reserved",
  "checked_in",
  "checked_out",
  "canceled",
];
module.exports = { VALID_BOOKING_STATUS };
