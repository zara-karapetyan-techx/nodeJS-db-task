const express = require("express");
const router = express.Router();
const store = require("../store");

router.get("/", (req, res) => {
  res.json(store.guests);
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const guest = store.guests.find((g) => g.id === id);
  if (!guest) {
    return res.status(404).json({ error: `guest with id ${id} not found` });
  }
  res.json(guest);
});

router.post("/", (req, res) => {
  const { first_name, last_name, email, phone, room_n, cleaned_at } =
    req.body || {};

  if (!first_name || !last_name || !email || !phone) {
    return res
      .status(400)
      .json({ error: "first_name, last_name, email, phone are required" });
  }

  const newId = store.guests.length
    ? Math.max(...store.guests.map((g) => g.id)) + 1
    : 1;

  const newGuest = {
    id: newId,
    first_name,
    last_name,
    email,
    phone,
    room_n: room_n ?? null,
    cleaned_at: cleaned_at ?? null,
  };

  store.guests.push(newGuest);
  res.status(201).json(newGuest);
});

router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);
  const idx = store.guests.findIndex((g) => g.id === id);
  if (idx === -1) {
    return res.status(404).json({ error: `guest with id ${id} not found` });
  }

  const allowed = [
    "first_name",
    "last_name",
    "email",
    "phone",
    "room_n",
    "cleaned_at",
  ];

  for (const key of Object.keys(req.body || {})) {
    if (allowed.includes(key)) {
      store.guests[idx][key] = req.body[key];
    }
  }

  res.json(store.guests[idx]);
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const before = store.guests.length;
  store.guests = store.guests.filter((g) => g.id !== id);

  if (store.guests.length === before) {
    return res.status(404).json({ error: `guest with id ${id} not found` });
  }

  return res.status(200).json({ message: "guest deleted successfully", id });
});

module.exports = router;
