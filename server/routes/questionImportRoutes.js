const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const QuestionImportController = require("../controllers/QuestionImportController");

router.post(
    "/",
    upload.single("file"),
    QuestionImportController.import
);

module.exports = router;