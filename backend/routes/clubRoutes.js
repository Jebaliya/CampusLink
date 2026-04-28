const express = require("express");
const router = express.Router();
const {
  getClubs,
  getClubById,
  createClub,
  updateClub,
  deleteClub,
  getMyClubs,
} = require("../controllers/clubController");
const { protect } = require("../middlewares/authMiddleware");
const { authorizeRoles } = require("../middlewares/roleMiddleware");

router.get("/", protect, getClubs);
router.get("/my-clubs", protect, getMyClubs);
router.get("/:id", protect, getClubById);
router.post("/", protect, authorizeRoles("admin"), createClub);
router.put("/:id", protect, authorizeRoles("admin"), updateClub);
router.delete("/:id", protect, authorizeRoles("admin"), deleteClub);

module.exports = router;
