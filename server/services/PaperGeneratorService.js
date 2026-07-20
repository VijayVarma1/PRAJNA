const QuestionService = require("./QuestionService");

class PaperGeneratorService {

    // =====================================================
    // RUNTIME STATE
    // =====================================================

    static database = null;

    static usage = new Map();
    // =====================================================
// ANALYTICS
// =====================================================

    static analytics = null;

    // =====================================================
    // GENERATE
    // =====================================================

    static generate(config) {

        this.validateConfiguration(config);

        this.database = QuestionService.getAll();

        this.initializeUsage();

        this.initializeAnalytics(config);

        const papers = [];

        for (

            let paperNumber = 1;

            paperNumber <= Number(config.numberOfPapers);

            paperNumber++

        ) {

            papers.push(

                this.generatePaper(

                    paperNumber,

                    config

                )

            );

        }

        return {

            papers,

            analytics:

                this.getAnalytics()

        };

    }

    // =====================================================
    // GENERATE SINGLE PAPER
    // =====================================================

    static generatePaper(

        paperNumber,

        config

    ) {

        const paper = {

            paperCode:

                this.generatePaperCode(

                    paperNumber

                ),

            questions: [],

            answerKey: []

        };

        const context = {

            usedQuestionIds:

                new Set(),

            usedProcedures:

                new Set()

        };

        this.generateObjectiveSection(

            paper,

            context,

            config

        );

        this.generateTrueFalseSection(

            paper,

            context,

            config

        );

        this.generateDescriptiveSection(

            paper,

            context,

            config

        );

        return paper;

    }

    // =====================================================
    // OBJECTIVE SECTION
    // =====================================================

    static generateObjectiveSection(

        paper,

        context,

        config

    ) {

        this.generateSection(
            paper,
            context,
            this.database.objectiveQuestions,
            config.objective,
            "objective"
        );

    }

    // =====================================================
    // TRUE FALSE SECTION
    // =====================================================

    static generateTrueFalseSection(

        paper,

        context,

        config

    ) {

        this.generateSection(
            paper,
            context,
            this.database.trueFalseQuestions,
            config.trueFalse,
            "truefalse"
        );

    }

    // =====================================================
    // DESCRIPTIVE SECTION
    // =====================================================

    static generateDescriptiveSection(

        paper,

        context,

        config

    ) {

        this.generateSection(
            paper,
            context,
            this.database.descriptiveQuestions,
            config.descriptive,
            "descriptive"
        );

    }

// =====================================================
// GENERATE SECTION
// =====================================================

    static generateSection(
        paper,
        context,
        questionPool,
        section,
        questionType
    ) {

    if (

        !section ||

        Number(section.totalQuestions) === 0

    ) {

        return;

    }

    const distribution =

        this.allocateDifficulty(

            section

        );

    for (const level of distribution) {

        const question =

            this.selectQuestion(

                questionPool,
                level,
                context

            );

        this.reserveQuestion(

            question,
            context

        );

        paper.questions.push({

            ...question,

            questionType

        });

        this.updateAnalytics(

            question,

            questionType,

            section.marks

        );

        paper.answerKey.push({

            questionId:

                question["Question ID"],

            answer:

                question["Correct Answer"]

        });

    }

}

// =====================================================
// VALIDATE CONFIGURATION
// =====================================================

static validateConfiguration(config) {

    if (!config) {

        throw new Error(

            "Generation configuration is required."

        );

    }

    if (

        Number(config.numberOfPapers) <= 0

    ) {

        throw new Error(

            "Invalid number of papers."

        );

    }

    this.validateSection(

        config.objective,
        "Objective"

    );

    this.validateSection(

        config.trueFalse,
        "True / False"

    );

    this.validateSection(

        config.descriptive,
        "Descriptive"

    );

}

// =====================================================
// VALIDATE SECTION
// =====================================================

    static validateSection(section, name) {

        if (!section) {
            return;
        }

        const total =
            Number(section.level1 || 0) +
            Number(section.level2 || 0) +
            Number(section.level3 || 0);

        if (total <= 0) {
            throw new Error(
                `${name} must contain at least one question.`
            );
        }

    }

// =====================================================
// ALLOCATE DIFFICULTY
// =====================================================

static allocateDifficulty(section) {

    const levels = [];

    for (

        let i = 0;

        i < Number(section.level1 || 0);

        i++

    ) {

        levels.push(1);

    }

    for (

        let i = 0;

        i < Number(section.level2 || 0);

        i++

    ) {

        levels.push(2);

    }

    for (

        let i = 0;

        i < Number(section.level3 || 0);

        i++

    ) {

        levels.push(3);

    }

    return this.shuffle(levels);

}

// =====================================================
// SELECT QUESTION
// =====================================================

static selectQuestion(

    questionPool,
    difficulty,
    context

) {

    const candidates =

        this.buildCandidates(

            questionPool,
            difficulty,
            context

        );

    if (candidates.length === 0) {

        throw new Error(

            `Unable to generate paper. No question available for Level ${difficulty}.`

        );

    }

    return this.pickCandidate(

        candidates

    );

}

// =====================================================
// BUILD CANDIDATES
// =====================================================

static buildCandidates(

    questionPool,
    difficulty,
    context

) {

    const sameLevel =

        questionPool.filter(

            question =>

                this.normalizeDifficulty(

                    question.Difficulty

                ) === difficulty &&

                !context.usedQuestionIds.has(

                    question["Question ID"]

                )

        );

    // -----------------------------------------
    // PHASE 1
    // Unused Question + Unused Procedure
    // -----------------------------------------

    let candidates =

        sameLevel.filter(

            question =>

                this.getUsage(question) === 0 &&

                !context.usedProcedures.has(

                    question["Safety Procedure"]

                )

        );

    if (candidates.length) {

        return candidates;

    }

    // -----------------------------------------
    // PHASE 2
    // Reused Question + Unused Procedure
    // -----------------------------------------

    candidates =

        sameLevel.filter(

            question =>

                !context.usedProcedures.has(

                    question["Safety Procedure"]

                )

        );

    if (candidates.length) {

        return candidates;

    }

    // -----------------------------------------
    // PHASE 3
    // Reused Question + Reused Procedure
    // -----------------------------------------

    return sameLevel;

}

// =====================================================
// PICK CANDIDATE
// =====================================================

static pickCandidate(

    candidates

) {

    let minimum = Infinity;

    candidates.forEach(

        question => {

            minimum = Math.min(

                minimum,

                this.getUsage(question)

            );

        }

    );

    const leastUsed =

        candidates.filter(

            question =>

                this.getUsage(question) === minimum

        );

    return leastUsed[

        Math.floor(

            Math.random() *

            leastUsed.length

        )

        ];

}

// =====================================================
// RESERVE QUESTION
// =====================================================

static reserveQuestion(

    question,
    context

) {

    context.usedQuestionIds.add(

        question["Question ID"]

    );

    context.usedProcedures.add(

        question["Safety Procedure"]

    );

    this.incrementUsage(

        question

    );

}

// =====================================================
// INITIALIZE USAGE
// =====================================================

static initializeUsage() {

    if (this.usage.size) {

        return;

    }

    [

        ...this.database.objectiveQuestions,

        ...this.database.trueFalseQuestions,

        ...this.database.descriptiveQuestions

    ].forEach(

        question => {

            this.usage.set(

                question["Question ID"],

                0

            );

        }

    );

}

// =====================================================
// INCREMENT USAGE
// =====================================================

static incrementUsage(

    question

) {

    const id =

        question["Question ID"];

    this.usage.set(

        id,

        this.getUsage(question) + 1

    );

}

// =====================================================
// GET USAGE
// =====================================================

static getUsage(

    question

) {

    return (

        this.usage.get(

            question["Question ID"]

        ) || 0

    );

}

// =====================================================
// NORMALIZE DIFFICULTY
// =====================================================

static normalizeDifficulty(

    difficulty

) {

    if (

        typeof difficulty === "number"

    ) {

        return difficulty;

    }

    const value = parseInt(

        String(difficulty)

            .replace(/[^\d]/g, ""),

        10

    );

    return Number.isNaN(value)

        ? 1

        : value;

}

// =====================================================
// PAPER CODE
// =====================================================

static generatePaperCode(

    paperNumber

) {

    return `PAPER-${String(

        paperNumber

    ).padStart(

        4,

        "0"

    )}`;

}

// =====================================================
// INITIALIZE ANALYTICS
// =====================================================

    static initializeAnalytics(config) {

        this.analytics = {

            papersGenerated:
                Number(config.numberOfPapers),

            totalQuestions:0,

            totalMarks:0,

            questionTypes:{

                objective:0,

                trueFalse:0,

                descriptive:0

            },

            difficulty:{

                level1:0,

                level2:0,

                level3:0

            },

            procedures:{}

        };

    }

    // =====================================================
// UPDATE ANALYTICS
// =====================================================

// =====================================================
// GET ANALYTICS
// =====================================================

static getAnalytics(){

    return {

        ...this.analytics,

        averageQuestionsPerPaper:

            this.analytics.papersGenerated
                ? this.analytics.totalQuestions /
                this.analytics.papersGenerated
                : 0,

        averageMarksPerPaper:

            this.analytics.papersGenerated
                ? this.analytics.totalMarks /
                this.analytics.papersGenerated
                : 0

    };

}

    static updateAnalytics(

        question,

        questionType,

        marks

    ) {

        this.analytics.totalQuestions++;

        this.analytics.totalMarks += Number(marks);

        if (questionType === "objective") {

            this.analytics.questionTypes.objective++;

        } else if (questionType === "truefalse") {

            this.analytics.questionTypes.trueFalse++;

        } else {

            this.analytics.questionTypes.descriptive++;

        }

        const level =

            this.normalizeDifficulty(
                question.Difficulty
            );

        if (level === 1) {

            this.analytics.difficulty.level1++;

        }

        if (level === 2) {

            this.analytics.difficulty.level2++;

        }

        if (level === 3) {

            this.analytics.difficulty.level3++;

        }

        const procedure =
            (
                question["Safety Procedure"] ||
                question["Procedure"] ||
                ""
            ).trim();

        if (procedure) {

            this.analytics.procedures[procedure] =
                (this.analytics.procedures[procedure] || 0) + 1;

        }
    }
// =====================================================
// SHUFFLE
// =====================================================

static shuffle(

    array

) {

    const result = [...array];

    for (

        let i =

            result.length - 1;

        i > 0;

        i--

    ) {

        const j = Math.floor(

            Math.random() *

            (i + 1)

        );

        [

            result[i],

            result[j]

        ] = [

            result[j],

            result[i]

        ];

    }

    return result;

}

}

module.exports = PaperGeneratorService;