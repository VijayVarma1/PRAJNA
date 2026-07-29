const isDev = !require("electron").app.isPackaged;

module.exports = {
    isDev,

    ports: {
        backend: 3000,
        frontend: 5173
    },

    startup: {
        backendTimeout: 30000,
        healthCheckInterval: 500
    }
};