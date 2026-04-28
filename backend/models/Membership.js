const mongoose = require("mongoose");

const membershipSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    club: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Club",
      required: true,
    },
    role: {
      type: String,
      enum: ["President", "Vice President", "Member"],
      default: "Member",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

membershipSchema.index({ user: 1, club: 1 }, { unique: true });

module.exports = mongoose.model("Membership", membershipSchema);
