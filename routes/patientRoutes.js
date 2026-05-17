const express = require("express");
const router = express.Router();
const {createPatient, getPatients, getPatientById, updatePatient, deletePatient} = require("../controllers/patientController");
const {protect, authorize} = require("../middleware/authMiddleware");
//create patient
router.post("/", protect, authorize("admin"), createPatient);
//get all patients 
router.get("/", protect, authorize("admin", "doctor"), getPatients);
//get one patient
router.get("/:id", protect, authorize("admin", "doctor", "patient"), getPatientById);
//update Patient
router.put("/:id", protect, authorize("admin"), updatePatient);
//deletepatient
router.delete("/:id", protect, authorize("admin"), deletePatient)

module.exports = router;