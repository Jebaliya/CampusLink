const Registration = require("../models/Registration");
const Event = require("../models/Event");

const registerEvent = async (req, res, next) => {
  try {
    const { eventId } = req.body;
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    const existing = await Registration.findOne({
      user: req.user.id,
      event: eventId,
    });
    if (existing) {
      return res
        .status(400)
        .json({ message: "Already registered for this event" });
    }

    const registration = await Registration.create({
      user: req.user.id,
      event: eventId,
    });
    res.status(201).json(registration);
  } catch (error) {
    next(error);
  }
};

const getMyRegistrations = async (req, res, next) => {
  try {
    const registrations = await Registration.find({
      user: req.user.id,
    }).populate("event");
    res.json(registrations);
  } catch (error) {
    next(error);
  }
};

const cancelRegistration = async (req, res, next) => {
  try {
    const registration = await Registration.findOne({
      user: req.user.id,
      event: req.params.eventId,
    });
    if (!registration) {
      return res.status(404).json({ message: "Registration not found" });
    }
    await registration.remove();
    res.json({ message: "Registration canceled" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerEvent,
  getMyRegistrations,
  cancelRegistration,
};
