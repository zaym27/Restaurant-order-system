const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const UserModel = require("../models/user.model");


class UserController {
  // Signup
  async signup({ fullName, email, password, phone }) {
    try {
      const exists = await UserModel.findOne({ email });
      if (exists) return { success: false, message: "Email already registered" };

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await UserModel.create({
        fullName,
        email,
        password: hashedPassword,
        phone,
        role: "client"
      });

      return { success: true, user };
    } catch (err) {
      return { success: false, message: "Signup failed", error: err.message };
    }
  }

  // Login
  async login({ email, password }) {
    try {
      const user = await UserModel.findOne({ email });
      if (!user) return { success: false, message: "User not found" };

      const match = await bcrypt.compare(password, user.password);
      if (!match) return { success: false, message: "Invalid credentials" };

      const token = jwt.sign(
        { userId: user._id, role: user.role },
        "your_secret_key", 
        { expiresIn: "7d" }
      );

      return { success: true, user, token };
    } catch (err) {
      return { success: false, message: "Login failed", error: err.message };
    }
  }

  // Add staff/manager by owner/manager
  async addUserByAdmin({ fullName, email, password, phone, role, position, addedBy }) {
    try {
      if (!["staff", "manager"].includes(role)) {
        return { success: false, message: "Invalid role for admin creation" };
      }

      const exists = await UserModel.findOne({ email });
      if (exists) return { success: false, message: "Email already exists" };

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await UserModel.create({
        fullName,
        email,
        password: hashedPassword,
        phone,
        role,
        position,
        addedBy,
      });

      return { success: true, user };
    } catch (err) {
      return { success: false, message: "Failed to add user", error: err.message };
    }
  }

  // Get users by role
  async getUsersByRole(role) {
    try {
      const users = await UserModel.find({ role });
      return { success: true, users };
    } catch (err) {
      return { success: false, message: "Error fetching users", error: err.message };
    }
  }

  // Get profile
  async getProfile(userId) {
    try {
      const user = await UserModel.findById(userId).select("-password");
      if (!user) return { success: false, message: "User not found" };
      return { success: true, user };
    } catch (err) {
      return { success: false, message: "Profile fetch failed", error: err.message };
    }
  }
}

module.exports = UserController;
