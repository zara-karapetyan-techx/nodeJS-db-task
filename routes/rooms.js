const express = require("express");
const router = express.Router();
const store = require("../store");

const VALID_STATUSES = ["available", "occupied", "maintenance"];

router.get("/", (req, res) => {
  res.json(store.rooms);
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const room = store.rooms.find((r) => r.id === id);
  if (!room) {
    return res.status(404).json({ error: `room with id ${id} not found` });
  }
  res.json(room);
});

router.post("/", (req, res) => {
  const { room_number, floor, status } = req.body || {};

  if (room_number == null || floor == null || !status) {
    return res
      .status(400)
      .json({ error: "room_number, floor, status are required" });
  }
  if (!VALID_STATUSES.includes(status)) {
    return res.status(400).json({
      error: "status must be one of ['available','occupied','maintenance']",
    });
  }

  const newId = store.rooms.length
    ? Math.max(...store.rooms.map((r) => r.id)) + 1
    : 1;

  const newRoom = { id: newId, room_number, floor, status };
  store.rooms.push(newRoom);
  res.status(201).json(newRoom);
});

router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);
  const idx = store.rooms.findIndex((r) => r.id === id);
  if (idx === -1) {
    return res.status(404).json({ error: `room with id ${id} not found` });
  }

  const allowed = ["room_number", "floor", "status"];
  if (req.body?.status && !VALID_STATUSES.includes(req.body.status)) {
    return res.status(400).json({
      error: "status must be one of ['available','occupied','maintenance']",
    });
  }

  for (const key of Object.keys(req.body || {})) {
    if (allowed.includes(key)) {
      store.rooms[idx][key] = req.body[key];
    }
  }

  res.json(store.rooms[idx]);
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const before = store.rooms.length;
  store.rooms = store.rooms.filter((r) => r.id !== id);

  if (store.rooms.length === before) {
    return res.status(404).json({ error: `room with id ${id} not found` });
  }

  return res.status(200).json({ message: "room deleted successfully", id });
});

module.exports = router;
