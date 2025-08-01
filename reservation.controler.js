const ReservationModel = require("../models/reservation.model");


class ReservationController {
    constructor() {
        
    }
  // Create a new reservation
  async createReservation(data) {
    try {
      const reservation = new ReservationModel(data);
      const saved = await reservation.save();
      return { success: true, data: saved };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  // Get all reservations
  async getAllReservations() {
    try {
      const reservations = await ReservationModel.find().sort({ reservationDate: -1 });
      return { success: true, data: reservations };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  // Get reservations by filters (date, status, etc.)
  async getReservationsByFilter(filter = {}) {
    try {
      const reservations = await ReservationModel.find(filter).sort({ reservationDate: 1 });
      return { success: true, data: reservations };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }

  // Update reservation status (optional)
  async updateReservationStatus(id, newStatus) {
    try {
      const updated = await ReservationModel.findByIdAndUpdate(
        id,
        { status: newStatus },
        { new: true }
      );
      if (!updated) throw new Error("Reservation not found");
      return { success: true, data: updated };
    } catch (error) {
      return { success: false, message: error.message };
    }
  }
}

module.exports = ReservationController;