const Appointment = require("../models/Appointment");

const createAppointment = async (req, res) => {
    try{
        const  {patient, doctor, clinic, appointmentDate, notes} = req.body;
        const existingAppointment = await Appointment.findOne({
            doctor: doctor,
            appointmentDate: appointmentDate  
        });
        if(existingAppointment) {
            return res.status(400).json({
                success: false,
                message: "Doctor already has an appointment at this time"
            });
        }

        const appointment = await Appointment.create({patient, doctor, clinic, appointmentDate, notes});
        res.status(201).json({
            success: true,
            data: appointment
        });
    } catch(error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const getAppointments = async (req, res) => {
    try{
        const appointments = await Appointment.find()
        .populate("patient")
        .populate("doctor")
        .populate("clinic");
        res.status(200).json({
            success: true,
            results: appointments.length,
            data: appointments
        });
    } catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getAppointmentById = async (req, res) => {
    try{
        const appointment = await Appointment.findById(req.params.id)
        .populate("patient")
        .populate("doctor")
        .populate("clinic");
        if(!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }
        res.status(200).json({
            success: true,
            data: appointment
        });
    } catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateAppointment = async (req, res) => {
    try{
        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );
        if(!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }
        res.status(200).json({
            success: true,
            data: appointment
        });
    } catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteAppointment = async (req, res) => {
    try{
        const appointment = await Appointment.findByIdAndDelete(req.params.id);
        if(!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "Appointment deleted successfully"
        });
    } catch(error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {createAppointment, getAppointments, getAppointmentById, updateAppointment, deleteAppointment};