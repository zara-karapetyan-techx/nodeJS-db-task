const express = require("express");
const ctrl = require("../controllers/rooms.controller");
const {
  validateIdParam,
  validateRoomCreate,
  validateRoomPatch,
} = require("../middleware/validate");

const router = express.Router();

router.get("/", ctrl.list);
router.get("/:id", validateIdParam, ctrl.get);
router.post("/", validateRoomCreate, ctrl.create);
router.patch("/:id", validateIdParam, validateRoomPatch, ctrl.update);
router.delete("/:id", validateIdParam, ctrl.remove);

module.exports = router;
