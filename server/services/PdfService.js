
            const fs = require("fs");
            const path = require("path");
            const PDFDocument = require("pdfkit");

// =====================================================
// PATHS
// =====================================================

            const OUTPUT_DIR = path.join(__dirname, "../storage/output");

            const HEADER_IMAGE = path.join(
                __dirname,
                "../assets/images/question-paper-header.png"
            );

            const FONT_REGULAR = path.join(__dirname, "../assets/fonts/GOTHIC.TTF");

            const FONT_BOLD = path.join(__dirname, "../assets/fonts/GOTHICB.TTF");

            const FONT_ITALIC = path.join(__dirname, "../assets/fonts/GOTHICI.TTF");

            const FONT_BOLD_ITALIC = path.join(__dirname, "../assets/fonts/GOTHICBI.TTF");

            console.log("FONT_REGULAR :", FONT_REGULAR);
            console.log("FONT_BOLD :", FONT_BOLD);
            console.log("Exists Regular :", fs.existsSync(FONT_REGULAR));
            console.log("Exists Bold :", fs.existsSync(FONT_BOLD));
            console.log("Exists Italic :", fs.existsSync(FONT_ITALIC));
            console.log("Exists BoldItalic :", fs.existsSync(FONT_BOLD_ITALIC));

            class PdfService {

                // =====================================================
                // PUBLIC
                // =====================================================

                static async generate(paper) {

                    this.ensureOutputDirectory();

                    const questionPaper =
                        await this.generateQuestionPaper(paper);

                    const answerKey =
                        await this.generateAnswerKey(paper);

                    return {

                        questionPaper,

                        answerKey

                    };

                }

                // =====================================================
                // QUESTION PAPER
                // =====================================================

                static generateQuestionPaper(paper) {

                    return new Promise((resolve, reject) => {

                        const filePath = path.join(
                            OUTPUT_DIR,
                            `${paper.paperCode}.pdf`
                        );

                        const pdf = new PDFDocument({

                            size: "A4",

                            margin: 40,

                            bufferPages: true,

                            autoFirstPage: true

                        });

                        // -------------------------------------------------
                        // Register Fonts
                        // -------------------------------------------------

                        pdf.registerFont(
                            "CG",
                            FONT_REGULAR
                        );

                        pdf.registerFont(
                            "CG-Bold",
                            FONT_BOLD
                        );

                        pdf.registerFont(
                            "CG-Italic",
                            FONT_ITALIC
                        );

                        pdf.registerFont(
                            "CG-BoldItalic",
                            FONT_BOLD_ITALIC
                        );

                        const stream =
                            fs.createWriteStream(filePath);

                        stream.on(
                            "finish",
                            () => resolve(filePath)
                        );

                        stream.on(
                            "error",
                            reject
                        );

                        pdf.pipe(stream);

                        // -------------------------------------------------
                        // HEADER
                        // -------------------------------------------------

                        // -------------------------------------------------
                        // HEADER
                        // -------------------------------------------------

                        PdfService.drawHeader(
                            pdf,
                            paper
                        );

                        // -------------------------------------------------
                        // SECTION 1
                        // -------------------------------------------------

                        const objectiveQuestions =
                            paper.questions.filter(q => {

                                const type =
                                    (
                                        q.questionType ||
                                        q.QuestionType ||
                                        q.TYPE ||
                                        ""
                                    ).toString().toLowerCase();

                                return (
                                    type.includes("objective") ||
                                    type.includes("mcq") ||
                                    type.includes("multiple")
                                );

                            });

                        const trueFalseQuestions =
                            paper.questions.filter(q => {

                                const type =
                                    (
                                        q.questionType ||
                                        q.QuestionType ||
                                        q.TYPE ||
                                        ""
                                    ).toString().toLowerCase();

                                return (
                                    type.includes("true") ||
                                    type.includes("false")
                                );

                            });

                        const descriptiveQuestions =
                            paper.questions.filter(q => {

                                const type =
                                    (
                                        q.questionType ||
                                        q.QuestionType ||
                                        q.TYPE ||
                                        ""
                                    ).toString().toLowerCase();

                                return (
                                    type.includes("descriptive") ||
                                    type.includes("subjective") ||
                                    type.includes("long") ||
                                    type.includes("short")
                                );

                            });

                        let questionNumber = 1;

                        if (objectiveQuestions.length > 0) {

                            PdfService.drawSectionTitle(
                                pdf,
                                "SECTION - I",
                                "OBJECTIVE TYPE QUESTIONS"
                            );

                            objectiveQuestions.forEach(question => {
                                PdfService.drawObjectiveQuestion(
                                    pdf,
                                    questionNumber++,
                                    question
                                );
                            });

                        }

                        if (trueFalseQuestions.length > 0) {

                            PdfService.drawSectionTitle(
                                pdf,
                                "SECTION - II",
                                "TRUE / FALSE QUESTIONS"
                            );

                            trueFalseQuestions.forEach(question => {
                                PdfService.drawTrueFalseQuestion(
                                    pdf,
                                    questionNumber++,
                                    question
                                );
                            });

                        }

                        if (descriptiveQuestions.length > 0) {

                            PdfService.drawSectionTitle(
                                pdf,
                                "SECTION - III",
                                "DESCRIPTIVE QUESTIONS"
                            );

                            descriptiveQuestions.forEach(question => {
                                PdfService.drawDescriptiveQuestion(
                                    pdf,
                                    questionNumber++,
                                    question
                                );
                            });

                        }

                        PdfService.drawFooter(pdf);

                        pdf.end();

                    });

                }

                // =====================================================
                // ANSWER KEY
                // =====================================================

                static generateAnswerKey(paper) {

                    return new Promise((resolve, reject) => {

                        const filePath = path.join(
                            OUTPUT_DIR,
                            `${paper.paperCode}-ANSWER.pdf`
                        );

                        const pdf = new PDFDocument({

                            size: "A4",

                            margin: 40,

                            bufferPages: true

                        });

                        pdf.registerFont("CG", FONT_REGULAR);
                        pdf.registerFont("CG-Bold", FONT_BOLD);
                        pdf.registerFont("CG-Italic", FONT_ITALIC);
                        pdf.registerFont("CG-BoldItalic", FONT_BOLD_ITALIC);

                        const stream =
                            fs.createWriteStream(filePath);

                        stream.on(
                            "finish",
                            () => resolve(filePath)
                        );

                        stream.on(
                            "error",
                            reject
                        );

                        pdf.pipe(stream);

                        // Call using the explicit class name context
                        PdfService.drawAnswerKeyHeader(
                            pdf,
                            paper
                        );

                        let answerNumber = 1;

                        const objectiveQuestions =
                            paper.questions.filter(q => {
                                const type = (q.questionType || q.QuestionType || q.TYPE || "").toString().toLowerCase();
                                return (type.includes("objective") || type.includes("mcq") || type.includes("multiple"));
                            });

                        const trueFalseQuestions =
                            paper.questions.filter(q => {
                                const type = (q.questionType || q.QuestionType || q.TYPE || "").toString().toLowerCase();
                                return (type.includes("true") || type.includes("false"));
                            });

                        const descriptiveQuestions =
                            paper.questions.filter(q => {
                                const type = (q.questionType || q.QuestionType || q.TYPE || "").toString().toLowerCase();
                                return (type.includes("descriptive") || type.includes("subjective") || type.includes("long") || type.includes("short"));
                            });

                        if (objectiveQuestions.length > 0) {
                            pdf.font("CG-Bold").fontSize(13).text("SECTION - I : OBJECTIVE");
                            pdf.moveDown(0.5);

                            objectiveQuestions.forEach(question => {
                                const answer = PdfService.getCorrectAnswer(question);
                                pdf.font("CG").fontSize(11).text(`${answerNumber++}. ${answer}`);
                            });
                            pdf.moveDown();
                        }

                        if (trueFalseQuestions.length > 0) {
                            pdf.font("CG-Bold").fontSize(13).text("SECTION - II : TRUE / FALSE");
                            pdf.moveDown(0.5);

                            trueFalseQuestions.forEach(question => {
                                const answer = PdfService.getCorrectAnswer(question);
                                pdf.font("CG").fontSize(11).text(`${answerNumber++}. ${answer}`);
                            });
                            pdf.moveDown();
                        }

                        if (descriptiveQuestions.length > 0) {
                            pdf.font("CG-Bold").fontSize(13).text("SECTION - III : DESCRIPTIVE");
                            pdf.moveDown(0.5);

                            descriptiveQuestions.forEach(question => {
                                const answer = PdfService.getModelAnswer(question);
                                pdf.font("CG").fontSize(11).text(`${answerNumber++}. ${answer}`);
                                pdf.moveDown(0.5);
                            });
                        }

                        PdfService.drawFooter(pdf);

                        pdf.end();

                    });

                }

                // =====================================================
                // HEADER
                // =====================================================

                static drawHeader(pdf, paper) {

                    // -------------------------------------------------
                    // Banner
                    // -------------------------------------------------

                    if (fs.existsSync(HEADER_IMAGE)) {

                        const bannerWidth = 525;
                        const bannerX = (pdf.page.width - bannerWidth) / 2;

                        pdf.image(
                            HEADER_IMAGE,
                            bannerX,
                            20,
                            {
                                width: bannerWidth
                            }
                        );

                        pdf.y = 165;
                    }

                    // -------------------------------------------------
                    // Paper Code
                    // -------------------------------------------------

                    pdf.y = 205;

                    pdf
                        .font("CG-Bold")
                        .fontSize(11)
                        .text(
                            `Paper Code : ${paper.paperCode}`,
                            40,
                            pdf.y,
                            {
                                width: 515,
                                align: "right"
                            }
                        );

                    pdf.moveDown(0.8);

                    // -------------------------------------------------
                    // Candidate Instructions Box
                    // -------------------------------------------------

                    const width = 535;
                    const left = (pdf.page.width - width) / 2;

                    const boxTop = pdf.y;
                    const boxHeight = 175;

                    pdf.lineWidth(0.6);
                    pdf
                        .rect(left, boxTop, width, boxHeight)
                        .stroke();

                    pdf
                        .font("CG-Bold")
                        .fontSize(11)
                        .fillColor("#0B2C6B")
                        .text(
                            "CANDIDATE INSTRUCTIONS",
                            left,
                            boxTop + 6,
                            {
                                width,
                                align: "center"
                            }
                        );

                    pdf.fillColor("black");

                    pdf
                        .moveTo(left, boxTop + 22)
                        .lineTo(left + width, boxTop + 22)
                        .stroke();

                    const instructions = [

                        "1. Read each question carefully before answering.",

                        "2. Attempt all questions.",

                        "3. Tick (✓) only one option for each Objective and True/False question.",

                        "4. Write descriptive answers clearly and legibly in the space provided.",

                        "5. No overwriting or use of correction fluid is permitted.",

                        "6. Mobile phones, reference material and discussion with others are prohibited.",

                        "7. Any unfair means will lead to disqualification of the assessment.",

                        "8. Submit the question paper and answer sheet to the invigilator after completion."

                    ];

                    pdf
                        .font("CG")
                        .fontSize(10);

                    let y = boxTop + 30;

                    instructions.forEach(line => {

                        pdf.text(
                            line,
                            left + 15,
                            y,
                            {
                                width: width - 30
                            }
                        );

                        y += 17;
                    });

                    pdf.y = boxTop + boxHeight + 8;
                }
                static drawAnswerKeyHeader(pdf, paper) {

                    if (fs.existsSync(HEADER_IMAGE)) {

                        const bannerWidth = 535;
                        const bannerX = (pdf.page.width - bannerWidth) / 2;

                        pdf.image(
                            HEADER_IMAGE,
                            bannerX,
                            20,
                            {
                                width: bannerWidth
                            }
                        );

                        pdf.y = 205;

                    } else {

                        pdf
                            .font("CG-Bold")
                            .fontSize(18)
                            .text("ANSWER KEY", {
                                align: "center"
                            });

                        pdf.moveDown();
                    }

                    pdf
                        .font("CG-Bold")
                        .fontSize(11)
                        .text(
                            `Paper Code : ${paper.paperCode}`,
                            40,
                            pdf.y,
                            {
                                width: 515,
                                align: "right"
                            }
                        );

                    pdf.moveDown(0.8);

                    pdf
                        .font("CG-Bold")
                        .fontSize(18)
                        .text(
                            "ANSWER KEY",
                            {
                                align: "center"
                            }
                        );

                    pdf.moveDown(0.4);

                    pdf
                        .moveTo(40, pdf.y)
                        .lineTo(555, pdf.y)
                        .stroke();

                    pdf.moveDown();
                }
// Continues in Part 4

                // =====================================================
                // SECTION TITLE
                // =====================================================

                static drawSectionTitle(
                    pdf,
                    section,
                    title
                ) {

                    this.ensurePage(pdf);

                    pdf.moveDown(0.5);

                    pdf
                        .font("CG-Bold")
                        .fontSize(14)
                        .text(
                            section,
                            {
                                align: "center"
                            }
                        );

                    pdf
                        .font("CG-Bold")
                        .fontSize(12)
                        .text(
                            title,
                            {
                                align: "center"
                            }
                        );

                    pdf.moveDown();

                    pdf
                        .moveTo(40, pdf.y)
                        .lineTo(555, pdf.y)
                        .stroke();

                    pdf.moveDown();

                }

                // =====================================================
                // OBJECTIVE QUESTION
                // =====================================================

                static drawObjectiveQuestion(
                    pdf,
                    number,
                    question
                ) {

                    this.ensurePage(pdf);

                    const questionText = this.getQuestionText(question);
                    const procedure = this.getProcedure(question);

                    pdf
                        .font("CG-Bold")
                        .fontSize(11)
                        .text(
                            `${number}. ${questionText}`,
                            {
                                width: 500
                            }
                        );

                    if (procedure) {

                        pdf
                            .font("CG-Italic")
                            .fontSize(9)
                            .fillColor("#666666")
                            .text(
                                `Procedure : ${procedure}`
                            );

                        pdf.fillColor("black");

                    }

                    pdf.moveDown(0.4);

                    const optionA =
                        question.OptionA ||
                        question["Option A"] ||
                        "";

                    const optionB =
                        question.OptionB ||
                        question["Option B"] ||
                        "";

                    const optionC =
                        question.OptionC ||
                        question["Option C"] ||
                        "";

                    const optionD =
                        question.OptionD ||
                        question["Option D"] ||
                        "";

                    pdf
                        .font("CG")
                        .fontSize(10);

                    if (optionA)
                        pdf.text(`A. ${optionA}`);

                    if (optionB)
                        pdf.text(`B. ${optionB}`);

                    if (optionC)
                        pdf.text(`C. ${optionC}`);

                    if (optionD)
                        pdf.text(`D. ${optionD}`);

                    pdf.moveDown();

                }

                // =====================================================
                // TRUE / FALSE QUESTION
                // =====================================================

                static drawTrueFalseQuestion(
                    pdf,
                    number,
                    question
                ) {

                    this.ensurePage(pdf);

                    const questionText = this.getQuestionText(question);
                    const procedure = this.getProcedure(question);

                    pdf
                        .font("CG-Bold")
                        .fontSize(11)
                        .text(
                            `${number}. ${questionText}`
                        );

                    if (procedure) {

                        pdf
                            .font("CG-Italic")
                            .fontSize(9)
                            .fillColor("#666666")
                            .text(
                                `Procedure : ${procedure}`
                            );

                        pdf.fillColor("black");

                    }

                    pdf.moveDown(0.5);

                    pdf
                        .font("CG")
                        .fontSize(10)
                        .text("☐ True");

                    pdf.text("☐ False");

                    pdf.moveDown();

                }

// Continues in Part 5
// =====================================================
// DESCRIPTIVE QUESTION
// =====================================================

                static drawDescriptiveQuestion(
                    pdf,
                    number,
                    question
                ) {

                    this.ensurePage(pdf, 170);

                    const questionText = this.getQuestionText(question);
                    const procedure = this.getProcedure(question);

                    pdf
                        .font("CG-Bold")
                        .fontSize(11)
                        .text(
                            `${number}. ${questionText}`,
                            {
                                width: 500
                            }
                        );

                    if (procedure) {

                        pdf
                            .font("CG-Italic")
                            .fontSize(9)
                            .fillColor("#666666")
                            .text(
                                `Procedure : ${procedure}`
                            );

                        pdf.fillColor("black");

                    }

                    pdf.moveDown();

                    // 1. Draw the box geometry safely
                    this.drawAnswerBox(
                        pdf,
                        120
                    );


                    // 3. Safe spacing: Only advance cursor if we are not at risk of blowing past margins
                    pdf.moveDown();

                }

// =====================================================
// ANSWER BOX
// =====================================================

                static drawAnswerBox(pdf, height = 120) {
                    this.ensurePage(pdf, height + 20);

                    const x = 45;
                    const y = pdf.y;
                    const width = 510;

                    pdf.rect(x, y, width, height).stroke();

                    // Anchor layout position explicitly to the bottom edge of the drawn box
                    pdf.y = y + height;
                }

                // =====================================================
                // FOOTER
                // =====================================================

                static drawFooter(pdf) {

                    const range = pdf.bufferedPageRange();

                    for (let i = range.start; i < range.start + range.count; i++) {

                        pdf.switchToPage(i);

                        const oldBottom = pdf.page.margins.bottom;
                        pdf.page.margins.bottom = 0;

                        pdf
                            .font("CG")
                            .fontSize(9)
                            .text(
                                `Page ${i + 1} of ${range.count}`,
                                40,
                                pdf.page.height - 30,
                                {
                                    width: 515,
                                    align: "right",
                                    lineBreak: false,
                                    continued: false
                                }
                            );

                        pdf.page.margins.bottom = oldBottom;
                    }
                }

// Continues in Part 6

                // =====================================================
                // PAGE BREAK MANAGEMENT
                // =====================================================

                static ensurePage(pdf, requiredHeight = 60) {

                    const bottomMargin = 60;
                    const pageHeight = pdf.page.height;

                    if (pdf.y + requiredHeight > pageHeight - bottomMargin) {

                        pdf.addPage();

                    }

                }

                // =====================================================
                // DRAW HORIZONTAL LINE
                // =====================================================

                static drawHorizontalLine(pdf) {

                    pdf
                        .moveTo(40, pdf.y)
                        .lineTo(555, pdf.y)
                        .stroke();

                    pdf.moveDown();

                }

                // =====================================================
                // SAFE VALUE
                // =====================================================

                static getValue(question, keys = []) {

                    for (const key of keys) {

                        if (

                            question[key] !== undefined &&
                            question[key] !== null &&
                            String(question[key]).trim() !== ""

                        ) {

                            return String(question[key]);

                        }

                    }

                    return "";

                }

                // =====================================================
                // QUESTION TYPE
                // =====================================================

                static getQuestionType(question) {

                    const type = this.getValue(question, [

                        "questionType",
                        "QuestionType",
                        "QUESTIONTYPE",
                        "TYPE",
                        "Type"

                    ]).toLowerCase();

                    if (

                        type.includes("objective") ||
                        type.includes("mcq") ||
                        type.includes("multiple")

                    ) {

                        return "objective";

                    }

                    if (

                        type.includes("true") ||
                        type.includes("false")

                    ) {

                        return "truefalse";

                    }

                    if (

                        type.includes("descriptive") ||
                        type.includes("subjective") ||
                        type.includes("essay") ||
                        type.includes("long") ||
                        type.includes("short")

                    ) {

                        return "descriptive";

                    }

                    return "objective";

                }

                // =====================================================
                // FILTER QUESTIONS
                // =====================================================

                static getQuestionsByType(questions, type) {

                    return questions.filter(question => {

                        return this.getQuestionType(question) === type;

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

// Continues in Part 7

                // =====================================================
                // ANSWER FORMATTERS
                // =====================================================

                static getCorrectAnswer(question) {

                    return this.getValue(question, [

                        "Correct Answer",
                        "CorrectAnswer",
                        "CORRECTANSWER",
                        "Answer",
                        "ANSWER",
                        "answer",
                        "Correct Option",
                        "CorrectOption",
                        "Correct_Answer"

                    ]);

                }

                static getModelAnswer(question) {

                    return this.getValue(question, [

                        "Model Answer",
                        "ModelAnswer",
                        "MODELANSWER",

                        "Suggested Answer",
                        "SuggestedAnswer",

                        "Correct Answer",
                        "CorrectAnswer",

                        "Answer",
                        "ANSWER",

                        "Description",
                        "DESCRIPTION",

                        "Explanation",
                        "EXPLANATION"

                    ]) || "";

                }

                // =====================================================
                // OPTION HELPERS
                // =====================================================

                static getOption(question, option) {

                    switch (option) {

                        case "A":

                            return this.getValue(question, [

                                "OptionA",
                                "OPTIONA",
                                "Option A",
                                "A"

                            ]);

                        case "B":

                            return this.getValue(question, [

                                "OptionB",
                                "OPTIONB",
                                "Option B",
                                "B"

                            ]);

                        case "C":

                            return this.getValue(question, [

                                "OptionC",
                                "OPTIONC",
                                "Option C",
                                "C"

                            ]);

                        case "D":

                            return this.getValue(question, [

                                "OptionD",
                                "OPTIOND",
                                "Option D",
                                "D"

                            ]);

                        default:

                            return "";

                    }

                }

                // =====================================================
                // QUESTION TEXT
                // =====================================================

                static getQuestionText(question) {

                    return this.getValue(question, [

                        "Question",
                        "QUESTION",
                        "QuestionText",
                        "QUESTIONTEXT",
                        "Statement",
                        "STATEMENT",
                        "Text",
                        "TEXT"

                    ]);

                }

                static getProcedure(question) {

                    return this.getValue(question, [

                        "Safety Procedure",
                        "Procedure",
                        "PROCEDURE",
                        "ProcedureName"

                    ]);

                }

                // =====================================================
                // DRAW BLANK LINES
                // =====================================================

                static drawWritingLines(
                    pdf,
                    count = 8
                ) {

                    const left = 45;
                    const right = 555;

                    for (let i = 0; i < count; i++) {

                        this.ensurePage(pdf, 18);

                        pdf
                            .moveTo(left, pdf.y)
                            .lineTo(right, pdf.y)
                            .stroke();

                        pdf.y += 18;

                    }

                }

// Continues in Part 8

                // =====================================================
                // PDF STYLE HELPERS
                // =====================================================

                static setNormalFont(pdf) {

                    pdf
                        .font("CG")
                        .fontSize(10);

                }

                static setBoldFont(pdf) {

                    pdf
                        .font("CG-Bold")
                        .fontSize(11);

                }

                static setHeadingFont(pdf) {

                    pdf
                        .font("CG-Bold")
                        .fontSize(14);

                }

                static setSubHeadingFont(pdf) {

                    pdf
                        .font("CG-Bold")
                        .fontSize(12);

                }

                // =====================================================
                // PAGE TITLE
                // =====================================================

                static drawPageTitle(pdf, title) {

                    this.ensurePage(pdf, 50);

                    pdf.moveDown(0.5);

                    this.setHeadingFont(pdf);

                    pdf.text(

                        title,

                        {

                            align: "center"

                        }

                    );

                    pdf.moveDown(0.5);

                    this.drawHorizontalLine(pdf);

                }

                // =====================================================
                // PAGE SPACING
                // =====================================================

                static addSpace(pdf, lines = 1) {

                    pdf.moveDown(lines);

                }

                // =====================================================
                // SAFE TEXT WRITER
                // =====================================================

                static writeText(

                    pdf,

                    text,

                    options = {}

                ) {

                    this.ensurePage(

                        pdf,

                        40

                    );

                    pdf.text(

                        text || "",

                        options

                    );

                }

                // =====================================================
                // QUESTION NUMBER
                // =====================================================

                static drawQuestionNumber(

                    pdf,

                    number

                ) {

                    this.setBoldFont(pdf);

                    pdf.text(

                        `${number}. `,

                        {

                            continued: true

                        }

                    );

                }

                // =====================================================
                // OPTION WRITER
                // =====================================================

                static drawOption(

                    pdf,

                    option,

                    value

                ) {

                    if (!value) return;

                    this.setNormalFont(pdf);

                    pdf.text(

                        `${option}. ${value}`

                    );

                }

                // =====================================================
                // BOOLEAN WRITER
                // =====================================================

                static drawTrueFalseOptions(pdf) {

                    this.setNormalFont(pdf);

                    pdf.text("☐ True");

                    pdf.text("☐ False");

                }

                // =====================================================
                // DESCRIPTIVE ANSWER AREA
                // =====================================================

                static drawAnswerLines(

                    pdf,

                    count = 10

                ) {

                    this.drawWritingLines(

                        pdf,

                        count

                    );

                }

// Continues in Part 9

                // =====================================================
                // PAPER SUMMARY
                // =====================================================

                static getPaperStatistics(paper) {

                    const objective =
                        this.getQuestionsByType(
                            paper.questions,
                            "objective"
                        ).length;

                    const trueFalse =
                        this.getQuestionsByType(
                            paper.questions,
                            "truefalse"
                        ).length;

                    const descriptive =
                        this.getQuestionsByType(
                            paper.questions,
                            "descriptive"
                        ).length;

                    return {

                        total:
                        paper.questions.length,

                        objective,

                        trueFalse,

                        descriptive

                    };

                }

                // =====================================================
                // PAGE INITIALIZER
                // =====================================================

                static startNewSection(

                    pdf,

                    section,

                    title

                ) {

                    this.ensurePage(

                        pdf,

                        120

                    );

                    pdf.moveDown();

                    this.drawSectionTitle(

                        pdf,

                        section,

                        title

                    );

                }

                // =====================================================
                // DRAW EMPTY SIGNATURE BLOCK
                // =====================================================

                static drawSignatureArea(pdf) {

                    this.ensureSpace(

                        pdf,

                        90

                    );

                    pdf.moveDown(2);

                    pdf.text(

                        "Employee Signature : ______________________________"

                    );

                    pdf.moveDown(2);

                    pdf.text(

                        "Evaluator Signature : ______________________________"

                    );

                }

                // =====================================================
                // CLOSE CLASS
                // =====================================================

            }

            module.exports = PdfService;