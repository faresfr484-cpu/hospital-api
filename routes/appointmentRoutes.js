const express = require("express");
const router = express.Router();
const {createAppointment, getAppointments, getAppointmentById, updateAppointment, deleteAppointment} = require("../controllers/appointmentController");
const {protect, authorize} = require("../middleware/authMiddleware");

//create appointment
router.post("/", protect, authorize("admin", "patient") , createAppointment);
//get all appointments
router.get("/", protect, authorize("admin", "doctor") , getAppointments);
//get appointmen by id
router.get("/:id", protect, authorize("admin", "doctor", "patient") , getAppointmentById);
//update appointment
router.put("/:id", protect, authorize("admin", "doctor") , updateAppointment);
//delete appointment
router.delete("/:id", protect, authorize("admin") , deleteAppointment);

module.exports = router;