const Response = require("../utils/response");

class SystemController {

    static health(req, res) {

        res.json(
            Response.success({
                application: "PRAJNA",
                version: "2.0.0"
            })
        );

    }

}

module.exports = SystemController;