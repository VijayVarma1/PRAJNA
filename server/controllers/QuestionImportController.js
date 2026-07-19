const Response = require("../utils/response");
const QuestionService = require("../services/QuestionService");

class QuestionImportController {

    static import(req, res) {

        try {

            if (!req.file) {

                return res.status(400).json(
                    Response.error("Please select an Excel file.")
                );

            }

            const result = QuestionService.importExcel(req.file.path);

            return res.json(

                Response.success(
                    result,
                    "Question Bank imported successfully."
                )

            );

        }
        catch (error) {

            console.error(error);

            return res.status(500).json(
                Response.error(error.message)
            );

        }

    }

}

module.exports = QuestionImportController;