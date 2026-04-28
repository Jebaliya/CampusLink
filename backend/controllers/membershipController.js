const Membership = require("../models/Membership");
const Club = require("../models/Club");
const JoinRequest = require("../models/JoinRequest");

const joinClub = async (req, res, next) => {
  try {
    const { clubId } = req.body;
    const club = await Club.findById(clubId);
    if (!club) {
      return res.status(404).json({ message: "Club not found" });
    }

    const existingMembership = await Membership.findOne({
      user: req.user.id,
      club: clubId,
    });
    if (existingMembership) {
      return res
        .status(400)
        .json({ message: "You are already a member of this club" });
    }

    const existingRequest = await JoinRequest.findOne({
      user: req.user.id,
      club: clubId,
    });
    if (existingRequest) {
      return res
        .status(400)
        .json({ message: "A join request for this club is already pending" });
    }

    const joinRequest = await JoinRequest.create({
      user: req.user.id,
      club: clubId,
      admin: club.admin || null,
      message: "",
    });

    res.status(201).json({
      message: "Your request has been submitted to the club admin.",
      request: joinRequest,
    });
  } catch (error) {
    next(error);
  }
};

const leaveClub = async (req, res, next) => {
  try {
    const membership = await Membership.findOne({
      user: req.user.id,
      club: req.params.clubId,
    });
    if (!membership) {
      return res.status(404).json({ message: "Membership not found" });
    }
    await membership.remove();
    res.json({ message: "Successfully left the club" });
  } catch (error) {
    next(error);
  }
};

const getMembersForClub = async (req, res, next) => {
  try {
    const members = await Membership.find({ club: req.params.clubId }).populate(
      "user",
      "name email role",
    );
    res.json(members);
  } catch (error) {
    next(error);
  }
};

const getJoinRequestsForClub = async (req, res, next) => {
  try {
    const requests = await JoinRequest.find({ club: req.params.clubId })
      .populate("user", "name email")
      .populate("admin", "name email")
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    next(error);
  }
};

const getAdminJoinRequests = async (req, res, next) => {
  try {
    const clubs = await Club.find().select("_id name");

    const requests = await JoinRequest.find({ status: "pending" })
      .populate("user", "name email")
      .populate("club", "name category")
      .populate("admin", "name email")
      .sort({ createdAt: -1 });

    res.json({ requests, clubs });
  } catch (error) {
    next(error);
  }
};

const getClubMemberships = async (req, res, next) => {
  try {
    const memberships = await Membership.find()
      .populate("user", "name email")
      .populate("club", "name")
      .sort({ "club.name": 1, role: 1 });

    const clubMemberships = memberships.reduce((acc, membership) => {
      if (!membership.club) return acc;
      const clubId = membership.club._id.toString();
      const existing = acc.find((item) => item.clubId === clubId);
      const memberData = {
        id: membership._id,
        name: membership.user?.name || "Unknown",
        email: membership.user?.email || "",
        role: membership.role,
      };

      if (existing) {
        existing.members.push(memberData);
      } else {
        acc.push({
          clubId,
          clubName: membership.club.name,
          members: [memberData],
        });
      }
      return acc;
    }, []);

    res.json({ clubMemberships });
  } catch (error) {
    next(error);
  }
};

const approveJoinRequest = async (req, res, next) => {
  try {
    const request = await JoinRequest.findById(req.params.requestId);
    if (!request) {
      return res.status(404).json({ message: "Join request not found" });
    }

    const club = await Club.findById(request.club);
    if (!club) {
      return res.status(404).json({ message: "Club not found" });
    }

    const existingMembership = await Membership.findOne({
      user: request.user,
      club: request.club,
    });
    if (!existingMembership) {
      await Membership.create({
        user: request.user,
        club: request.club,
        role: "Member",
      });
    }

    request.status = "approved";
    await request.save();

    res.json({ message: "Join request approved" });
  } catch (error) {
    next(error);
  }
};

const updateMembershipRole = async (req, res, next) => {
  try {
    const { membershipId } = req.params;
    const { role } = req.body;
    const validRoles = ["President", "Vice President", "Member"];

    if (!validRoles.includes(role)) {
      return res.status(400).json({ message: "Invalid membership role" });
    }

    const membership = await Membership.findById(membershipId).populate("club");
    if (!membership) {
      return res.status(404).json({ message: "Membership not found" });
    }

    const club = membership.club;
    const actingMembership = await Membership.findOne({
      user: req.user.id,
      club: club._id,
    });

    const isPresident =
      req.user.role === "admin" ||
      (actingMembership && actingMembership.role === "President");

    if (!isPresident) {
      return res.status(403).json({
        message: "Only a club President or Admin can change membership roles",
      });
    }

    membership.role = role;
    await membership.save();

    res.json({
      message: "Membership role updated",
      membership,
    });
  } catch (error) {
    next(error);
  }
};

const declineJoinRequest = async (req, res, next) => {
  try {
    const request = await JoinRequest.findById(req.params.requestId);
    if (!request) {
      return res.status(404).json({ message: "Join request not found" });
    }

    const club = await Club.findById(request.club);
    if (!club) {
      return res.status(404).json({ message: "Club not found" });
    }

    request.status = "declined";
    await request.save();

    res.json({ message: "Join request declined" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  joinClub,
  leaveClub,
  getMembersForClub,
  getJoinRequestsForClub,
  getAdminJoinRequests,
  getClubMemberships,
  approveJoinRequest,
  declineJoinRequest,
  updateMembershipRole,
};
