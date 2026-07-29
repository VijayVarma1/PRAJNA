const http = require("http");
const { spawn } = require("child_process");
const { getServerPath } = require("./paths");

let serverProcess = null;

function waitForServer(port = 3000, timeout = 15000) {
    return new Promise((resolve, reject) => {
        const start = Date.now();

        function check() {
            http.get(`http://127.0.0.1:${port}`, () => {
                resolve();
            }).on("error", () => {
                if (Date.now() - start > timeout) {
                    reject(new Error("Server startup timeout"));
                } else {
                    setTimeout(check, 500);
                }
            });
        }

        check();
    });
}

function startServer() {
    return new Promise((resolve, reject) => {

        const serverFile = getServerPath();

        console.log("Starting server:");
        console.log(serverFile);

        serverProcess = spawn(process.execPath, [serverFile], {
            stdio: "inherit",
            env: process.env
        });

        serverProcess.on("error", reject);

        waitForServer()
            .then(resolve)
            .catch(reject);

    });
}

function stopServer() {
    if (serverProcess) {
        serverProcess.kill();
        serverProcess = null;
    }
}

module.exports = {
    waitForServer,
    startServer,
    stopServer
};