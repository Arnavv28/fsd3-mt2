const Registration = require("../models/Registration");
const Event = require("../models/Event");

// Register a student for an event
const createRegistration = async (req, res) => {
    try {
        const { studentName, rollNumber, email, department, eventId } = req.body;

        // Check whether the event exists
        const event = await Event.findById(eventId);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        // Check whether the student is already registered
        const existingRegistration = await Registration.findOne({
            rollNumber,
            eventId
        });

        if (existingRegistration) {
            return res.status(409).json({
                message: "Student is already registered for this event"
            });
        }

        // Check participant limit
        const registrationCount = await Registration.countDocuments({ eventId });

        if (registrationCount >= event.maxParticipants) {
            return res.status(400).json({
                message: "Event registration is full"
            });
        }

        const registration = await Registration.create({
            studentName,
            rollNumber,
            email,
            department,
            eventId
        });

        res.status(201).json({
            message: "Registration successful",
            registration
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Get all registrations
const getRegistrations = async (req, res) => {
    try {
        const registrations = await Registration.find()
            .populate("eventId", "title category eventDate")
            .sort({ createdAt: -1 });

        res.status(200).json(registrations);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createRegistration,
    getRegistrations
};