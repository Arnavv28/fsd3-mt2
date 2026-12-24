
const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema(
    {
        studentName: {
            type: String,
            required: true,
            trim: true
        },

        rollNumber: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            trim: true
        },

        department: {
            type: String,
            required: true
        },

        eventId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Event",
            required: true
        }
    },
    { timestamps: true }
);

// Prevent duplicate registration for the same event
registrationSchema.index(
    { rollNumber: 1, eventId: 1 },
    { unique: true }
);

module.exports = mongoose.model("Registration", registrationSchema);
