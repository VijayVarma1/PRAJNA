const app = require("./app");

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {

    console.log("====================================");
    console.log("PRAJNA Server Started");
    console.log(`Listening on Port: ${PORT}`);
    console.log("====================================");

});

server.on("listening", () => {

    console.log("Server is listening...");

});

server.on("error", (err) => {

    console.error("Server Error:", err);

});

process.on("exit", (code) => {

    console.log("Process exited with code:", code);

});

process.on("uncaughtException", (err) => {

    console.error("Uncaught Exception:", err);

});

process.on("unhandledRejection", (err) => {

    console.error("Unhandled Rejection:", err);

});