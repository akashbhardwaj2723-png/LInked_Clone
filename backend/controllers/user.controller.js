import fs from "fs";

import Profile from "../models/profile.model.js";
import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import crypto from "crypto";
import PDFDocument from "pdfkit";
import ConnectRequest from "../models/connections.model.js";
import { populate } from "dotenv";

const converterUserDataToPdf = async (userData) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument();
      const outputPath = crypto.randomBytes(16).toString("hex") + ".pdf";

      const stream = fs.createWriteStream("uplodes/" + outputPath);

      doc.pipe(stream);

      const profilePicture = userData.userId.profilePicture;

      const imagePath = `uplodes/${
        profilePicture === "default.jpg"
          ? "userPlaceholder.jpg"
          : profilePicture
      }`;

      if (fs.existsSync(imagePath)) {
        doc.image(imagePath, 50, 50, {
          width: 100,
          height: 100,
          fit: [100, 100],
        });
      }
        doc.moveDown(7);
      doc.fontSize(14).text(`Name: ${userData.userId.name}`);
      
      doc.text(`UserName: ${userData.userId.userName}`);
      doc.text(`Email: ${userData.userId.email}`);
      doc.text(`Bio: ${userData.bio}`);
      doc.text(`Current Position: ${userData.currentPost}`);

      doc.fontSize(14).text("Past Work");

      userData.pastWork.forEach((work) => {
        doc.text(`Company Name: ${work.company}`);
        doc.text(`Position: ${work.position}`);
        doc.text(`Years: ${work.years}`);
      });

      doc.end();

      stream.on("finish", () => resolve(outputPath));
      stream.on("error", reject);
    } catch (err) {
      reject(err);
    }
  });
};

export const register = async (req, res) => {
  try {
    console.log(req.body);

    const { name, email, password, userName } = req.body;
    if (!name || !userName || !password || !email) {
      return res.status(400).json({ message: "All fild are required:" });
    }
    const user = await User.findOne({ email });
    if (user)
      return res.status(400).json({ message: "User All ready exists:" });

    const hasedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name: name,
      userName: userName,
      email: email,
      password: hasedPassword,
    });
    await newUser.save();

    const profile = new Profile({ userId: newUser._id });
    await profile.save();

    return res.json({ message: "User Created" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "All Filds are required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User Does Not Exists" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(404).json({ message: "Invalid Credentials" });

    const token = crypto.randomBytes(32).toString("hex");

    await User.updateOne({ _id: user._id }, { token });
    return res.json({ token: token });
  } catch (err) {
    console.log(err.message);

    return res.status(500).json({ message: err.message });
  }
};

export const uplodeProfilePicture = async (req, res) => {
  const { token } = req.body;

  try {
    const user = await User.findOne({ token: token });

    if (!user) {
      return res.status(404).json({ message: "User Not found" });
    }
    user.profilePicture = req.file.filename;

    await user.save();
    return res.json({ message: "Profile Picture Update" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const userProfileUpdate = async (req, res) => {
  try {
    const { token, ...newUserData } = req.body;
    const user = await User.findOne({ token });
    if (!user) {
      return res.status(404).json({ message: "User not Found" });
    }

    const { userName, email } = newUserData;
    const existingUser = await User.findOne({ $or: [{ userName }, { email }] });

    if (existingUser) {
      if (existingUser || String(existingUser._id) !== String(user._id)) {
        return res.status(400).json({ message: "User allReady exist" });
      }
    }
    Object.assign(user, newUserData);
    await user.save();
    return res.json("Profile Updated");
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const getUserAndProfile = async (req, res) => {
  try {
    const { token } = req.query;

    const user = await User.findOne({ token });
    // console.log("TOKEN RECEIVED:", token);
    // console.log("USER FOUND:", user?._id);

    if (!user) {
      return res.status(404).json({ message: "User not Found" });
    }

    let userProfile = await Profile.findOne({
      userId: user._id,
    });

    if (!userProfile) {
      userProfile = await Profile.create({
        userId: user._id,
      });
    }

    await userProfile.populate("userId", "name userName email profilePicture");

    // console.log("PROFILE FOUND:", userProfile);
    return res.status(200).json({ profile: userProfile });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const updateProfileData = async (req, res) => {
  try {
    const { token, ...newProfileData } = req.body;
    const userProfile = await User.findOne({ token: token });

    if (!userProfile) {
      return res.status(400).json({ message: "User Not Found" });
    }
    const profile_to_update = await Profile.findOne({
      userId: userProfile._id,
    });
    Object.assign(profile_to_update, newProfileData);

    await profile_to_update.save();
    return res.json({ message: "Profile Update" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const getAllUserProfile = async (req, res) => {
  try {
    const profile = await Profile.find().populate(
      "userId",
      "name userName email profilePicture",
    );

    return res.status(200).json({ profile });
  } catch (err) {
    console.log(err.message);
    return res.status(500).json({ message: err.message });
  }
};

export const downlodeProfile = async (req, res) => {
  try {
    const { id } = req.query;

    const userProfile = await Profile.findOne({ userId: id }).populate(
      "userId",
      "name userName email profilePicture",
    );

    if (!userProfile) {
      return res.status(404).json({ message: "Profile Not Found" });
    }

    let outputPath = await converterUserDataToPdf(userProfile);

    return res.json({ message: outputPath });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const sendConnectionRequest = async (req, res) => {
  const { token, connectionId } = req.body;
  try {
    const user = await User.findOne({ token });
    if (!user) {
      return res.status(400).json({ message: "User Not Found" });
    }
    const connectionUser = await User.findOne({ _id: connectionId });
    if (!connectionUser) {
      return res.status(404).json({ message: "Connection user not found" });
    }

    const existingRequest = await ConnectRequest.findOne({
      userId: user._id,
      connectionId: connectionUser._id,
    });
    if (existingRequest) {
      return res.status(400).json({ message: "Request allReady Send" });
    }

    const request = new ConnectRequest({
      userId: user._id,
      connectionId: connectionUser._id,
    });
    await request.save();
    return res.json({ message: "Requset Sent" });
  } catch (arr) {
    return res.status(500).json({ message: err.message });
  }
};

export const getMyConnectionRequest = async (req, res) => {
  const { token } = req.query;

  try {
    const user = await User.findOne({ token: token });

    if (!user) {
      return res.status(400).json({ message: "User Not Found" });
    }

    const connections = await ConnectRequest.find({
      userId: user._id,
    }).populate("connectionId", "name userName email profilePicture");

    return res.json(connections);

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
export const whatAreMyConnection = async (req, res) => {
  const { token } = req.ruery;
  try {
    const user = await User.findOne({ token: token });
    if (!user) {
      return res.status(400).json({ message: "User Not Found" });
    }

    const connections = await ConnectRequest.find({
      connectionId: user._id,
      status_accepted: true,
    }).populate("userId", "name userName email profilePicture");

    return res.json(connections);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const acceptConnectionRequest = async (req, res) => {
  const { token, requestId, action_type } = req.body;

  try {
    const user = await User.findOne({ token });

    if (!user) {
      return res.status(400).json({ message: "User Not Found" });
    }

    const connections = await ConnectRequest.findOne({
      _id: requestId,
      connectionId: user._id,
    });

    if (!connections) {
      return res.status(404).json({ message: "Connection not Found" });
    }

    if (action_type === "accept") {
      connections.status_accepted = true;
    } else {
      connections.status_accepted = false;
    }

    await connections.save();

    return res.json({ message: "Request Updated" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const getUserProfileAndUserBaseOnUserName = async (req, res) => {
  // console.log("Request", req.query);

  const { username } = req.query;
  // console.log("User:", username);

  try {
    const user = await User.findOne({ userName: username });

    if (!user) {
      return res.status(400).json({ message: "User not Found" });
    }
    const userProfile = await Profile.findOne({ userId: user._id }).populate(
      "userId",
      "name userName email profilePicture",
    );
    // console.log(userProfile);

    return res.json({ Profile: userProfile });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};
