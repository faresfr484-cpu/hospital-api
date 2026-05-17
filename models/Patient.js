const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    age: {
        type: Number,
        required: true,
        min: [0, "Age must be positive"],
        max: [120, "Age too high"]
    },
    gender: {
        type: String,
        enum: ["male", "female"],
        required: true
    },
    phone: {
        type: String,
        match: /^[0-9]+$/
    },
    disease: {
        type: String,
        default: "Not diagnosed yet"
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Patient",patientSchema);