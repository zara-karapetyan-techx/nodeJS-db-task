const express = require("express");
const router = express.Router();
const store = require("../store");

function isValidISODate(s) {
  return typeof s === "string" && !isNaN(Date.parse(s));
}

function nextId(arr) {
  return arr.length ? Math.max(...arr.map((x) => x.id)) + 1 : 1;
}

router.get("/", (req, res) => {
  res.json(store.bookings);
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const booking = store.bookings.find((b) => b.id === id);
  if (!booking) {
    return res.status(404).json({ error: `booking with id ${id} not found` });
  }
  res.json(booking);
});

router.post("/", (req, res) => {
  const {
    guest_id,
    room_id,
    check_in_date,
    check_out_date,
    num_guests,
    status,
  } = req.body || {};

  if (
    guest_id == null ||
    room_id == null ||
    !check_in_date ||
    !check_out_date ||
    num_guests == null
  ) {
    return res.status(400).json({
      error:
        "guest_id, room_id, check_in_date, check_out_date, num_guests are required",
    });
  }

  if (!isValidISODate(check_in_date) || !isValidISODate(check_out_date)) {
    return res.status(400).json({
      error:
        "check_in_date and check_out_date must be valid ISO dates (e.g., 2025-09-10)",
    });
  }

  const inDate = new Date(check_in_date);
  const outDate = new Date(check_out_date);
  if (!(outDate > inDate)) {
    return res
      .status(400)
      .json({ error: "check_out_date must be after check_in_date" });
  }

  const gId = Number(guest_id);
  const rId = Number(room_id);
  const ng = Number(num_guests);

  const guestExists = store.guests.some((g) => g.id === gId);
  const roomExists = store.rooms.some((r) => r.id === rId);

  if (!guestExists)
    return res
      .status(400)
      .json({ error: `guest_id ${guest_id} does not exist` });
  if (!roomExists)
    return res.status(400).json({ error: `room_id ${room_id} does not exist` });

  const newBooking = {
    id: nextId(store.bookings),
    guest_id: gId,
    room_id: rId,
    check_in_date,
    check_out_date,
    num_guests: ng,
    status: status || "active",
  };

  store.bookings.push(newBooking);
  res.status(201).json(newBooking);
});

router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);
  const idx = store.bookings.findIndex((b) => b.id === id);
  if (idx === -1) {
    return res.status(404).json({ error: `booking with id ${id} not found` });
  }

  const allowed = [
    "guest_id",
    "room_id",
    "check_in_date",
    "check_out_date",
    "num_guests",
    "status",
  ];
  const patch = req.body || {};

  if (patch.check_in_date && !isValidISODate(patch.check_in_date)) {
    return res
      .status(400)
      .json({ error: "check_in_date must be a valid ISO date" });
  }
  if (patch.check_out_date && !isValidISODate(patch.check_out_date)) {
    return res
      .status(400)
      .json({ error: "check_out_date must be a valid ISO date" });
  }
  if (patch.check_in_date && patch.check_out_date) {
    const inDate = new Date(patch.check_in_date);
    const outDate = new Date(patch.check_out_date);
    if (!(outDate > inDate)) {
      return res
        .status(400)
        .json({ error: "check_out_date must be after check_in_date" });
    }
  }

  if (patch.guest_id != null) {
    const gId = Number(patch.guest_id);
    if (!store.guests.some((g) => g.id === gId)) {
      return res
        .status(400)
        .json({ error: `guest_id ${patch.guest_id} does not exist` });
    }
  }
  if (patch.room_id != null) {
    const rId = Number(patch.room_id);
    if (!store.rooms.some((r) => r.id === rId)) {
      return res
        .status(400)
        .json({ error: `room_id ${patch.room_id} does not exist` });
    }
  }

  for (const key of Object.keys(patch)) {
    if (allowed.includes(key)) {
      store.bookings[idx][key] = patch[key];
    }
  }

  res.json(store.bookings[idx]);
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const before = store.bookings.length;
  store.bookings = store.bookings.filter((b) => b.id !== id);

  if (store.bookings.length === before) {
    return res.status(404).json({ error: `booking with id ${id} not found` });
  }

  return res.status(200).json({ message: "booking deleted successfully", id });
});

module.exports = router;
