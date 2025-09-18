const express = require("express");
const ctrl = require("../controllers/guests.controller");
const {
  validateIdParam,
  validateGuestCreate,
  validateGuestPatch,
} = require("../middleware/validate");

const router = express.Router();

router.get("/", ctrl.list);
router.get("/:id", validateIdParam, ctrl.get);
router.post("/", validateGuestCreate, ctrl.create);
router.patch("/:id", validateIdParam, validateGuestPatch, ctrl.update);
router.delete("/:id", validateIdParam, ctrl.remove);

module.exports = router;
