const express = require("express");
const router = express.Router();
const {
  getNotifications,
  markAsRead,
  markAllAsRead,
} = require("../controllers/notificationController");
const { protect } = require("../middlewares/authMiddleware");

router.get("/", protect, getNotifications);
router.patch("/:id/read", protect, markAsRead);
router.patch("/", protect, markAllAsRead);

module.exports = router;
