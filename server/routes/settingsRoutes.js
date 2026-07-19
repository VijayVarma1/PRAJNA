const express = require("express");

const router = express.Router();

const SettingsController = require("../controllers/SettingsController");

router.get("/", SettingsController.get);

router.post("/", SettingsController.save);

module.exports = router;