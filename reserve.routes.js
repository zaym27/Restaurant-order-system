const express = require("express");
const ReservationController = require("../controllers/reservation.controler");
const reserveEndpoint = express.Router();

const RC = new ReservationController();

reserveEndpoint.post("/reservation", async (req, res) => {
  try {
    const result = await RC.createReservation(req.body);
    res.status(result.success ? 200 : 400).json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});


module.exports = reserveEndpoint;