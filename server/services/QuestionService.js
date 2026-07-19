const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");

const FILE = path.join(
    __dirname,
    "../storage/questions.json"
);

class QuestionService {

    // ======================================================
    // Create Empty Database
    // ======================================================

    static createDatabase() {

        return {

            meta: {

                version: 1,

                lastUpdated: "",

                objectiveCount: 0,

                trueFalseCount: 0,

                descriptiveCount: 0,

                totalQuestions: 0

            },

            objectiveQuestions: [],

            trueFalseQuestions: [],

            descriptiveQuestions: [],

            procedureList: []

        };

    }

    // ======================================================
    // Load Database
    // ======================================================

    static load() {

        if (!fs.existsSync(FILE)) {

            fs.mkdirSync(

                path.dirname(FILE),

                {

                    recursive: true

                }

            );

            fs.writeFileSync(

                FILE,

                JSON.stringify(

                    this.createDatabase(),

                    null,

                    2

                )

            );

        }

        return JSON.parse(

            fs.readFileSync(

                FILE,

                "utf8"

            )

        );

    }

    // ======================================================
    // Save Database
    // ======================================================

    static save(database) {

        database.meta.objectiveCount =

            database.objectiveQuestions.length;

        database.meta.trueFalseCount =

            database.trueFalseQuestions.length;

        database.meta.descriptiveCount =

            database.descriptiveQuestions.length;

        database.meta.totalQuestions =

            database.meta.objectiveCount +

            database.meta.trueFalseCount +

            database.meta.descriptiveCount;

        database.meta.lastUpdated =

            new Date().toISOString();

        fs.mkdirSync(

            path.dirname(FILE),

            {

                recursive: true

            }

        );

        fs.writeFileSync(

            FILE,

            JSON.stringify(

                database,

                null,

                2

            )

        );

    }

    // ======================================================
    // Get All
    // ======================================================

    static getAll() {

        return this.load();

    }

    // ======================================================
    // Store Single Question
    // ======================================================

    static store(question) {

        return question;

    }

    // ======================================================
    // Import Excel
    // ======================================================

    static importExcel(filePath) {

        const workbook = XLSX.readFile(filePath);

        const database = this.createDatabase();

        if (workbook.Sheets["OBJECTIVE_QUESTIONS"]) {

            database.objectiveQuestions =

                XLSX.utils.sheet_to_json(

                    workbook.Sheets["OBJECTIVE_QUESTIONS"]

                );

        }

        if (workbook.Sheets["TRUE_FALSE_QUESTIONS"]) {

            database.trueFalseQuestions =

                XLSX.utils.sheet_to_json(

                    workbook.Sheets["TRUE_FALSE_QUESTIONS"]

                );

        }

        if (workbook.Sheets["DESCRIPTIVE_QUESTIONS"]) {

            database.descriptiveQuestions =

                XLSX.utils.sheet_to_json(

                    workbook.Sheets["DESCRIPTIVE_QUESTIONS"]

                );

        }

        if (workbook.Sheets["PROCEDURE_LIST"]) {

            database.procedureList =

                XLSX.utils.sheet_to_json(

                    workbook.Sheets["PROCEDURE_LIST"]

                );

        }

        this.save(database);

        return {

            objective:

            database.objectiveQuestions.length,

            trueFalse:

            database.trueFalseQuestions.length,

            descriptive:

            database.descriptiveQuestions.length,

            procedures:

            database.procedureList.length,

            total:

            database.meta.totalQuestions

        };

    }

    // ======================================================
    // Generate (Legacy Stub)
    // ======================================================

    static generate(request) {

        return request;

    }

}

module.exports = QuestionService;