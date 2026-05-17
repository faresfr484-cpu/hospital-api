const express = require("express");

const router = express.Router();

const {
    createDoctor,
    getDoctors,
    getDoctorById,
    updateDoctor,
    deleteDoctor
} = require("../controllers/doctorController");

const {
    protect,
    authorize
} = require("../middleware/authMiddleware");

// get all doctors
router.get(
    "/",
    protect,
    authorize("admin", "doctor"),
    getDoctors
);

// get doctor by id
router.get(
    "/:id",
    protect,
    authorize("admin", "doctor"),
    getDoctorById
);

// create doctor
router.post(
    "/",
    protect,
    authorize("admin"),
    createDoctor
);

// update doctor
router.put(
    "/:id",
    protect,
    authorize("admin"),
    updateDoctor
);

// delete doctor
router.delete(
    "/:id",
    protect,
    authorize("admin"),
    deleteDoctor
);

module.exports = router;