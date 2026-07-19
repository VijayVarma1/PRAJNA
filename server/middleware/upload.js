const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadFolder = path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadFolder)) {
    fs.mkdirSync(uploadFolder, { recursive: true });
}

const storage = multer.diskStorage({

    destination(req, file, cb) {
        cb(null, uploadFolder);
    },

    filename(req, file, cb) {

        const extension = path.extname(file.originalname);

        cb(
            null,
            Date.now() + extension
        );

    }

});

module.exports = multer({ storage });