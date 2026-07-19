const Response = require("../utils/response");

const QuestionService = require("../services/QuestionService");
const PaperGeneratorService = require("../services/PaperGeneratorService");
const PdfService = require("../services/PdfService");
const ZipService = require("../services/ZipService");

class QuestionController {

    // =====================================================
    // GET ALL QUESTIONS
    // =====================================================

    static index(req, res) {

        try {

            const questions = QuestionService.getAll();

            return res.json(

                Response.success(

                    questions,

                    "Questions fetched successfully."

                )

            );

        }

        catch (error) {

            return res.status(500).json(

                Response.error(

                    error.message

                )

            );

        }

    }

    // =====================================================
    // IMPORT QUESTION BANK
    // =====================================================

    static store(req, res) {

        try {

            if (!req.file) {

                return res.status(400).json(

                    Response.error(

                        "Excel file is required."

                    )

                );

            }

            const result = QuestionService.importExcel(

                req.file.path

            );

            return res.json(

                Response.success(

                    result,

                    "Question bank imported successfully."

                )

            );

        }

        catch (error) {

            return res.status(500).json(

                Response.error(

                    error.message

                )

            );

        }

    }

    // =====================================================
    // GENERATE QUESTION PAPERS
    // =====================================================

    static async generate(req, res) {

        try {

            const papers =

                PaperGeneratorService.generate(

                    req.body

                );

            for (const paper of papers) {

                paper.files = await PdfService.generate(

                    paper

                );

            }

            const zip =

                await ZipService.create(

                    papers

                );

            return res.download(

                zip.zipPath,

                zip.zipName,

                (error) => {

                    ZipService.cleanup(

                        papers

                    );

                    ZipService.delete(

                        zip.zipPath

                    );

                    if (error) {

                        console.error(error);

                    }

                }

            );

        }

        catch (error) {

            console.error(error);

            return res.status(500).json(

                Response.error(

                    error.message

                )

            );

        }

    }

}

module.exports = QuestionController;