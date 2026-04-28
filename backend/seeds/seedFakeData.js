const path = require("path");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

dotenv.config({ path: path.resolve(__dirname, "../.env") });

const User = require("../models/User");
const Club = require("../models/Club");
const Membership = require("../models/Membership");

const sampleUsers = [
  {
    name: "Alicia Chen",
    email: "alicia.chen@example.com",
    password: "Password123",
  },
  {
    name: "Ravi Patel",
    email: "ravi.patel@example.com",
    password: "Password123",
  },
  {
    name: "Megan Lee",
    email: "megan.lee@example.com",
    password: "Password123",
  },
  {
    name: "Carlos Rivera",
    email: "carlos.rivera@example.com",
    password: "Password123",
  },
  {
    name: "Nina Johnson",
    email: "nina.johnson@example.com",
    password: "Password123",
  },
  {
    name: "Samuel Wong",
    email: "samuel.wong@example.com",
    password: "Password123",
  },
  {
    name: "Emily Davis",
    email: "emily.davis@example.com",
    password: "Password123",
  },
  {
    name: "Omar Hassan",
    email: "omar.hassan@example.com",
    password: "Password123",
  },
  {
    name: "Priya Singh",
    email: "priya.singh@example.com",
    password: "Password123",
  },
];

const sampleClubs = [
  {
    name: "Developers Student Club",
    category: "SITAICS Club",
    domain: "Developers",
    description:
      "Focuses on coding, software development, hackathons, and building real-world tech projects.",
  },
  {
    name: "The Cyber Alliance (TCA)",
    category: "SITAICS Club",
    domain: "Developers",
    description:
      "Dedicated to cybersecurity awareness, ethical hacking, and digital defense skills.",
  },
  {
    name: "AI Forum",
    category: "SITAICS Club",
    domain: "Developers",
    description:
      "Explores artificial intelligence, machine learning, and data science through workshops and projects.",
  },
  {
    name: "Speak to Lead!!",
    category: "SITAICS Club",
    domain: "Developers",
    description:
      "Enhances communication, public speaking, and leadership skills among students.",
  },
  {
    name: "Mobile Application Developer Club",
    category: "SITAICS Club",
    domain: "Developers",
    description:
      "Focuses on designing and developing mobile applications for Android and iOS platforms.",
  },
  {
    name: "Cyber Forensics Club",
    category: "SITAICS Club",
    domain: "Developers",
    description:
      "Specializes in digital investigation, cybercrime analysis, and forensic techniques.",
  },
  {
    name: "Drone Club",
    category: "SITAICS Club",
    domain: "Developers",
    description:
      "Works on drone technology, aerial robotics, and practical applications of UAV systems.",
  },
  {
    name: "Outdoor Activities Club",
    category: "SITAICS Club",
    domain: "Developers",
    description:
      "Organizes adventure activities, sports events, and promotes physical fitness and teamwork.",
  },

  {
    name: "Qalavant Club",
    category: "RRU Core Club",
    domain: "Cultural",
    description:
      "Promotes music, singing, and performing arts through cultural events and competitions.",
  },
  {
    name: "Pixelverse Cinematography Club",
    category: "RRU Core Club",
    domain: "Cultural",
    description:
      "Focuses on filmmaking, video editing, photography, and visual storytelling.",
  },
  {
    name: "Dhrupad Club",
    category: "RRU Core Club",
    domain: "Cultural",
    description:
      "Encourages classical music and traditional Indian vocal art forms.",
  },
  {
    name: "Natanam Club",
    category: "RRU Core Club",
    domain: "Cultural",
    description:
      "Dedicated to dance forms including classical and modern styles.",
  },
  {
    name: "Pakwaan Cooking Club",
    category: "RRU Core Club",
    domain: "Cultural",
    description:
      "Explores culinary skills, cooking techniques, and food culture.",
  },
  {
    name: "Eventique Club",
    category: "RRU Core Club",
    domain: "Cultural",
    description: "Manages and organizes events, fests, and campus activities.",
  },
  {
    name: "Aakriti Art & Craft Club",
    category: "RRU Core Club",
    domain: "Cultural",
    description:
      "Encourages creativity through art, painting, and craft-making activities.",
  },
  {
    name: "IncuBeta Club",
    category: "RRU Core Club",
    domain: "Cultural",
    description:
      "Supports entrepreneurship, startups, and innovative business ideas.",
  },
];
const seed = async () => {
  try {
    const dbUri = process.env.MONGO_URI || "mongodb://localhost:27017/";
    await mongoose.connect(dbUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("Connected to MongoDB for seeding.");

    await Membership.deleteMany();
    await Club.deleteMany();
    await User.deleteMany();

    const hashedUsers = await Promise.all(
      sampleUsers.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10),
      })),
    );

    const createdUsers = await User.insertMany(hashedUsers);

    const clubs = await Club.insertMany(
      sampleClubs.map((club) => ({
        ...club,
        admin: createdUsers[0]._id,
      })),
    );

    const memberships = [
      {
        user: createdUsers[0]._id,
        club: clubs[0]._id,
        role: "President",
      },
      {
        user: createdUsers[1]._id,
        club: clubs[0]._id,
        role: "Vice President",
      },
      {
        user: createdUsers[2]._id,
        club: clubs[0]._id,
        role: "Member",
      },
      {
        user: createdUsers[3]._id,
        club: clubs[0]._id,
        role: "Member",
      },
      {
        user: createdUsers[4]._id,
        club: clubs[1]._id,
        role: "President",
      },
      {
        user: createdUsers[5]._id,
        club: clubs[1]._id,
        role: "Vice President",
      },
      {
        user: createdUsers[6]._id,
        club: clubs[1]._id,
        role: "Member",
      },
      {
        user: createdUsers[7]._id,
        club: clubs[2]._id,
        role: "President",
      },
      {
        user: createdUsers[8]._id,
        club: clubs[2]._id,
        role: "Member",
      },
    ];

    await Membership.insertMany(memberships);

    console.log("Seed data inserted successfully.");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seed();
