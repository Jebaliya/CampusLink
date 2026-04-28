const express = require("express");
const router = express.Router();
const {
  registerEvent,
  getMyRegistrations,
  cancelRegistration,
} = require("../controllers/registrationController");
const { protect } = require("../middlewares/authMiddleware");

router.post("/", protect, registerEvent);
router.get("/my", protect, getMyRegistrations);
router.delete("/cancel/:eventId", protect, cancelRegistration);

module.exports = router;
