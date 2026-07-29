const path = require("path");
const { app } = require("electron");

function getServerPath() {
    if (app.isPackaged) {
        return path.join(
            process.resourcesPath,
            "app.asar.unpacked",
            "server",
            "server.js"
        );
    }

    return path.join(__dirname, "..", "server", "server.js");
}

module.exports = {
    getServerPath
};