const express = require("express");
const ctrl = require("../controllers/bookings.controller");
const {
  validateIdParam,
  validateBookingCreate,
  validateBookingPatch,
} = require("../middleware/validate");

const router = express.Router();

router.get("/", ctrl.list);
router.get("/:id", validateIdParam, ctrl.get);
router.post("/", validateBookingCreate, ctrl.create);
router.patch("/:id", validateIdParam, validateBookingPatch, ctrl.update);
router.delete("/:id", validateIdParam, ctrl.remove);

module.exports = router;
