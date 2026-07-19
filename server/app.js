const express = require("express");
const cors = require("cors");

const systemRoutes = require("./routes/systemRoutes");
const settingsRoutes = require("./routes/settingsRoutes");
const questionRoutes = require("./routes/questionRoutes");
const questionImportRoutes = require("./routes/questionImportRoutes");

const app = express();

// ======================================================
// Global Middlewares
// ======================================================

app.use(cors());

app.use(express.json());

app.use(
    express.urlencoded({
        extended: true,
    })
);

// ======================================================
// API Routes
// ======================================================

// System
app.use("/api/system", systemRoutes);

// Settings
app.use("/api/settings", settingsRoutes);

// Excel Import (Must be placed before general CRUD to avoid path blocking)
app.use("/api/questions/import", questionImportRoutes);

// Question CRUD & Generation Operations
app.use("/api/questions", questionRoutes);

// ======================================================
// 404 Handler
// ======================================================

app.use((req, res) => {

    res.status(404).json({
        success: false,
        message: "API endpoint not found.",
    });

});

// ======================================================

module.exports = app;