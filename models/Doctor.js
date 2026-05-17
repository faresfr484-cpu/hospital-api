const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    specialization: {
        type: String,
        required: true
    },
    clinic: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Clinic",
        required: true
    },
    phone: {
        type: String,
        match: /^[0-9]+$/
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Doctor", doctorSchema);