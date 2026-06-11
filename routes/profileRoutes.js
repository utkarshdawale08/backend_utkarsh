const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const { createProfile, getProfile, updateProfile, deleteProfile } = require("../controller/profileController");

const router = express.Router();

router.post("/", authMiddleware, createProfile);
router.get("/", authMiddleware, getProfile);
router.put("/", authMiddleware, updateProfile);
router.delete("/", authMiddleware, deleteProfile);

module.exports = router;
