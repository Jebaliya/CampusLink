const express = require("express");
const router = express.Router();
const {
  joinClub,
  leaveClub,
  getMembersForClub,
  getJoinRequestsForClub,
  getAdminJoinRequests,
  approveJoinRequest,
  declineJoinRequest,
  updateMembershipRole,
  getClubMemberships,
} = require("../controllers/membershipController");
const { protect } = require("../middlewares/authMiddleware");
const { authorizeRoles } = require("../middlewares/roleMiddleware");

router.post("/join", protect, joinClub);
router.delete("/leave/:clubId", protect, leaveClub);
router.get(
  "/club/:clubId",
  protect,
  authorizeRoles("admin"),
  getMembersForClub,
);
router.get(
  "/requests/:clubId",
  protect,
  authorizeRoles("admin"),
  getJoinRequestsForClub,
);
router.get(
  "/admin-requests",
  protect,
  authorizeRoles("admin"),
  getAdminJoinRequests,
);
router.get("/clubs", protect, getClubMemberships);
router.post(
  "/requests/:requestId/approve",
  protect,
  authorizeRoles("admin"),
  approveJoinRequest,
);
router.post(
  "/requests/:requestId/decline",
  protect,
  authorizeRoles("admin"),
  declineJoinRequest,
);
router.patch("/:membershipId/role", protect, updateMembershipRole);

module.exports = router;
