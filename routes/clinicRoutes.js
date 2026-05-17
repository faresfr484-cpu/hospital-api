const express = require("express");
const router = express.Router();
const {createClinic, getClinics, getClinicById, updateClinic, deleteClinic} = require("../controllers/clinicController");
const {protect, authorize} = require("../middleware/authMiddleware");

//create clinic
router.post("/", protect, authorize("admin"), createClinic);
//get all clinics
router.get("/", protect, authorize("admin", "doctor", "patient") , getClinics);
//get clinic by id
router.get("/:id", protect, authorize("admin", "doctor", "patient"), getClinicById);
//update clinic
router.put("/:id", protect, authorize("admin"), updateClinic);
//delete clinic
router.delete("/:id", protect, authorize("admin"), deleteClinic);

module.exports = router;
