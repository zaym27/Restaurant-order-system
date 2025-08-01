const express = require("express");
const UserController = require("../controllers/user.controller");
const authEndpoint = express.Router();

const UC = new UserController();

// Signup
authEndpoint.post("/signup", async (req, res) => {
  try {
    const result = await UC.signup(req.body);
    res.status(result.success ? 200 : 400).json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

// Login
authEndpoint.post("/login", async (req, res) => {
  try {
    const result = await UC.login(req.body);
    res.status(result.success ? 200 : 401).json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

// Add Staff/Manager (protected route ideally)
authEndpoint.post("/add-user", async (req, res) => {
  try {
    const result = await UC.addUserByAdmin(req.body);
    res.status(result.success ? 200 : 400).json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

// Get Users by Role
authEndpoint.get("/users/:role", async (req, res) => {
  try {
    const result = await UC.getUsersByRole(req.params.role);
    res.status(result.success ? 200 : 400).json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

// Get Profile (e.g., /profile/:userId)
authEndpoint.get("/profile/:userId", async (req, res) => {
  try {
    const result = await UC.getProfile(req.params.userId);
    res.status(result.success ? 200 : 404).json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});

module.exports = authEndpoint;
