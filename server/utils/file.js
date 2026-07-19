const fs = require("fs");
const path = require("path");

function ensureFile(filePath, defaultData = []) {
    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(
            filePath,
            JSON.stringify(defaultData, null, 2),
            "utf8"
        );
    }
}

function readJson(filePath) {
    ensureFile(filePath);

    const raw = fs.readFileSync(filePath, "utf8");

    return raw.trim() ? JSON.parse(raw) : [];
}

function writeJson(filePath, data) {
    fs.writeFileSync(
        filePath,
        JSON.stringify(data, null, 2),
        "utf8"
    );
}

module.exports = {
    ensureFile,
    readJson,
    writeJson,
};