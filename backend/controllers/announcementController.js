const Announcement = require("../models/Announcement");
const Club = require("../models/Club");
const Membership = require("../models/Membership");
const Notification = require("../models/Notification");

const createAnnouncement = async (req, res, next) => {
  try {
    const { clubId, title, message } = req.body;

    if (!title || !message) {
      return res
        .status(400)
        .json({ message: "Title and message are required" });
    }

    const club = await Club.findById(clubId);
    if (!club) {
      return res.status(404).json({ message: "Club not found" });
    }

    const announcement = await Announcement.create({
      club: clubId,
      title,
      message,
      createdBy: req.user.id,
    });

    // Get all members of the club
    const members = await Membership.find({ club: clubId }).select("user");

    // Create notifications for all club members
    const notifications = members.map((member) => ({
      userId: member.user,
      clubId,
      title: "New Announcement",
      message: title,
    }));

    if (notifications.length > 0) {
      await Notification.insertMany(notifications);
    }

    res.status(201).json(announcement);
  } catch (error) {
    next(error);
  }
};

const getAnnouncements = async (req, res, next) => {
  try {
    const announcements = await Announcement.find({ club: req.params.clubId })
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });
    res.json(announcements);
  } catch (error) {
    next(error);
  }
};

const deleteAnnouncement = async (req, res, next) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
      return res.status(404).json({ message: "Announcement not found" });
    }
    await announcement.remove();
    res.json({ message: "Announcement deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createAnnouncement,
  getAnnouncements,
  deleteAnnouncement,
};
