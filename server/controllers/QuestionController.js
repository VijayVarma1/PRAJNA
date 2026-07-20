const Response = require("../utils/response");

const QuestionService = require("../services/QuestionService");
const PaperGeneratorService = require("../services/PaperGeneratorService");
const PdfService = require("../services/PdfService");
const ZipService = require("../services/ZipService");
const GenerationJobService = require("../services/GenerationJobService");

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

            const {

                papers,

                analytics

            } = PaperGeneratorService.generate(

                req.body

            );

            // -----------------------------------
            // Generate PDFs
            // -----------------------------------

            for (const paper of papers) {

                paper.files = await PdfService.generate(

                    paper

                );

            }

            // -----------------------------------
            // Create ZIP
            // -----------------------------------

            const zip = await ZipService.create(

                papers

            );

            // -----------------------------------
            // Create Generation Job
            // -----------------------------------

            const jobId = GenerationJobService.create({

                papers,

                analytics,

                zipPath: zip.zipPath,

                zipName: zip.zipName

            });

            // -----------------------------------
            // Return Analytics
            // -----------------------------------

            return res.json(

                Response.success(

                    {

                        jobId,

                        analytics

                    },

                    "Question papers generated successfully."

                )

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

    // =====================================================
    // DOWNLOAD GENERATED ZIP
    // =====================================================

    static download(req, res) {

        try {

            const { jobId } = req.params;

            const job = GenerationJobService.get(

                jobId

            );

            if (!job) {

                return res.status(404).json(

                    Response.error(

                        "Generation job not found."

                    )

                );

            }

            return res.download(

                job.zipPath,

                job.zipName,

                (error) => {

                    ZipService.cleanup(

                        job.papers

                    );

                    ZipService.delete(

                        job.zipPath

                    );

                    GenerationJobService.remove(

                        jobId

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