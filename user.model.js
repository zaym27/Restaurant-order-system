const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },

  password: {
    type: String,
    required: true,
  },

  phone: {
    type: String,
    default: '',
  },

  role: {
    type: String,
    enum: ['client', 'staff', 'manager', 'owner'],
    default: 'client',
  },

  // Only for staff, manager, owner
  position: {
    type: String, // e.g., Waiter, Cashier, Kitchen Staff, General Manager
    default: '',
  },

  profileImage: {
    type: String,
    default: '',
  },

  isActive: {
    type: Boolean,
    default: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },

  // Optional: for tracking who added the staff (only for owner/manager actions)
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'users',
    default: null,
  }
});

const UserModel = mongoose.model('users', userSchema);
module.exports = UserModel;
