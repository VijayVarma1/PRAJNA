const Response = require("../utils/response");
const SettingsService = require("../services/SettingsService");

class SettingsController {

    static get(req, res) {
        res.json(
            Response.success(SettingsService.getSettings())
        );
    }

    static save(req, res) {

        const settings = SettingsService.saveSettings(req.body);

        res.json(
            Response.success(settings, "Settings saved successfully.")
        );

    }

}

module.exports = SettingsController;
