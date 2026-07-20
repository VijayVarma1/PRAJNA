const express = require("express");

const router = express.Router();

const QuestionController =
    require("../controllers/QuestionController");

// =========================================
// Question APIs
// =========================================

router.get(
    "/",
    QuestionController.index
);

router.post(
    "/",
    QuestionController.store
);

router.post(
    "/generate",
    QuestionController.generate
);

router.get(
    "/download/:jobId",
    QuestionController.download
);

// =========================================

module.exports = router;