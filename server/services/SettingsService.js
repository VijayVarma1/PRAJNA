const StorageService = require("./StorageService");

class SettingsService {

    static getSettings() {
        return StorageService.load("settings.json");
    }

    static saveSettings(settings) {
        StorageService.save("settings.json", settings);
        return settings;
    }

}

module.exports = SettingsService;