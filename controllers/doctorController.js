const Doctor = require("../models/Doctor");

const createDoctor = async (req, res) => {
    try {
        const doctor = await Doctor.create(req.body);

        res.status(201).json({
            success: true,
            data: doctor
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const getDoctors = async (req, res) => {
    try{
        const doctors = await Doctor.find().populate("clinic");
        res.status(200).json({
            success: true,
            results: doctors.length,
            data: doctors
        });
    } catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getDoctorById = async (req, res) => {
    try{
        const doctor = await Doctor.findById(req.params.id).populate("clinic");
        if(!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }
        res.status(200).json({
            success: true,
            data: doctor
        });
    } catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateDoctor = async (req, res) => {
    try{
        const doctor = await Doctor.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );
        if(!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }
        res.status(200).json({
            success: true,
            data: doctor
        });
    } catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteDoctor = async (req, res) => {
    try{
        const doctor = await Doctor.findByIdAndDelete(req.params.id);
        if(!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "Doctor deleted successfully"
        });
    } catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {createDoctor, getDoctors, getDoctorById, updateDoctor, deleteDoctor};