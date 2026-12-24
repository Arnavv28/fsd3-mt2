const express = require("express");
const router = express.Router();

const {
    createRegistration,
    getRegistrations
} = require("../controllers/registration.controller");

// POST: Register a student
router.post("/", createRegistration);

// GET: Get all registrations
router.get("/", getRegistrations);

module.exports = router;