const Club = require("../models/Club");
const Membership = require("../models/Membership");

const getClubs = async (req, res, next) => {
  try {
    const clubs = await Club.find().populate("admin", "name email");
    res.json(clubs);
  } catch (error) {
    next(error);
  }
};

const getClubById = async (req, res, next) => {
  try {
    const club = await Club.findById(req.params.id).populate(
      "admin",
      "name email",
    );
    if (!club) {
      return res.status(404).json({ message: "Club not found" });
    }
    res.json(club);
  } catch (error) {
    next(error);
  }
};

const createClub = async (req, res, next) => {
  try {
    const { name, category, description, admin } = req.body;
    const club = await Club.create({ name, category, description, admin });
    res.status(201).json(club);
  } catch (error) {
    next(error);
  }
};

const updateClub = async (req, res, next) => {
  try {
    const club = await Club.findById(req.params.id);
    if (!club) {
      return res.status(404).json({ message: "Club not found" });
    }
    const { name, category, description, admin } = req.body;
    club.name = name || club.name;
    club.category = category || club.category;
    club.description = description || club.description;
    club.admin = admin || club.admin;
    const updatedClub = await club.save();
    res.json(updatedClub);
  } catch (error) {
    next(error);
  }
};

const deleteClub = async (req, res, next) => {
  try {
    const club = await Club.findById(req.params.id);
    if (!club) {
      return res.status(404).json({ message: "Club not found" });
    }
    await Membership.deleteMany({ club: club._id });
    await club.remove();
    res.json({ message: "Club deleted" });
  } catch (error) {
    next(error);
  }
};

const getMyClubs = async (req, res, next) => {
  try {
    const memberships = await Membership.find({ user: req.user.id }).populate({
      path: "club",
      populate: { path: "admin", select: "name email" },
    });
    const clubs = memberships.map((membership) => membership.club);
    res.json(clubs);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getClubs,
  getClubById,
  createClub,
  updateClub,
  deleteClub,
  getMyClubs,
};
