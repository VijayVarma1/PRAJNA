const express = require("express");

const router = express.Router();

const SystemController = require("../controllers/SystemController");

router.get("/health", SystemController.health);

module.exports = router;