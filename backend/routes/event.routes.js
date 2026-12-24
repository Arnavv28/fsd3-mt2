const express = require("express");
const router = express.Router();

const {
    createEvent,
    getEvents,
    deleteEvent
} = require("../controllers/event.controller");

// POST: Create an event
router.post("/", createEvent);

// GET: Get all events
router.get("/", getEvents);

// DELETE: Delete an event by ID
router.delete("/:id", deleteEvent);

module.exports = router;