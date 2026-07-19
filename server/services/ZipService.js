const fs = require("fs");
const path = require("path");
const archiver = require("archiver");

const OUTPUT_DIR = path.join(__dirname, "../storage/output");

class ZipService {

    // =====================================================
    // CREATE ZIP
    // =====================================================

    static async create(papers) {

        this.ensureOutputDirectory();

        const zipName = `QuestionPapers_${Date.now()}.zip`;

        const zipPath = path.join(
            OUTPUT_DIR,
            zipName
        );

        return new Promise((resolve, reject) => {

            const output = fs.createWriteStream(zipPath);

            const archive = archiver("zip", {
                zlib: {
                    level: 9
                }
            });

            output.on("close", () => {

                resolve({

                    zipName,

                    zipPath,

                    size: archive.pointer()

                });

            });

            output.on("error", reject);

            archive.on("error", reject);

            archive.pipe(output);

            papers.forEach((paper) => {

                if (
                    paper.files &&
                    paper.files.questionPaper &&
                    fs.existsSync(paper.files.questionPaper)
                ) {

                    archive.file(
                        paper.files.questionPaper,
                        {
                            name: path.basename(
                                paper.files.questionPaper
                            )
                        }
                    );

                }

                if (
                    paper.files &&
                    paper.files.answerKey &&
                    fs.existsSync(paper.files.answerKey)
                ) {

                    archive.file(
                        paper.files.answerKey,
                        {
                            name: path.basename(
                                paper.files.answerKey
                            )
                        }
                    );

                }

            });

            archive.finalize();

        });

    }

    // =====================================================
    // DELETE ZIP
    // =====================================================

    static delete(zipPath) {

        if (
            zipPath &&
            fs.existsSync(zipPath)
        ) {

            fs.unlinkSync(zipPath);

        }

    }

    // =====================================================
    // DELETE GENERATED PDF FILES
    // =====================================================

    static cleanup(papers) {

        papers.forEach((paper) => {

            if (
                paper.files &&
                paper.files.questionPaper &&
                fs.existsSync(paper.files.questionPaper)
            ) {

                fs.unlinkSync(
                    paper.files.questionPaper
                );

            }

            if (
                paper.files &&
                paper.files.answerKey &&
                fs.existsSync(paper.files.answerKey)
            ) {

                fs.unlinkSync(
                    paper.files.answerKey
                );

            }

        });

    }

    // =====================================================
    // OUTPUT DIRECTORY
    // =====================================================

    static ensureOutputDirectory() {

        if (!fs.existsSync(OUTPUT_DIR)) {

            fs.mkdirSync(
                OUTPUT_DIR,
                {
                    recursive: true
                }
            );

        }

    }

}

module.exports = ZipService;