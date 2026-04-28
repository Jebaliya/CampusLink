const express = require("express");
const router = express.Router();
const {
  createAnnouncement,
  getAnnouncements,
  deleteAnnouncement,
} = require("../controllers/announcementController");
const { protect } = require("../middlewares/authMiddleware");
const { authorizeRoles } = require("../middlewares/roleMiddleware");

router.get("/club/:clubId", protect, getAnnouncements);
router.post("/", protect, authorizeRoles("admin"), createAnnouncement);
router.delete("/:id", protect, authorizeRoles("admin"), deleteAnnouncement);

module.exports = router;
