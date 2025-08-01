


const mongoose = require( "mongoose")

const ReservationSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: true,
    trim: true,
  },
  contactNumber: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    default: "",
  },
  numberOfGuests: {
    type: Number,
    required: true,
    min: 1,
  },
  reservationDate: {
    type: Date,
    required: true,
  },
  timeSlot: {
    type: String, // e.g., "7:00 PM - 9:00 PM"
    required: true,
  },
  tableNumber: {
    type: Number,
    default: null, // You can assign table numbers later
  },
  specialRequest: {
    type: String,
    default: "",
  },
  status: {
    type: String,
    enum: ["pending", "confirmed", "cancelled", "completed"],
    default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const ReservationModel = mongoose.model("reservations", ReservationSchema);
module.exports = ReservationModel;
