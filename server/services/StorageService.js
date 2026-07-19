const path = require("path");

const {
    readJson,
    writeJson,
} = require("../utils/file");

class StorageService {

    static load(file) {

        const filePath = path.join(
            __dirname,
            "..",
            "storage",
            file
        );

        return readJson(filePath);

    }

    static save(file, data) {

        const filePath = path.join(
            __dirname,
            "..",
            "storage",
            file
        );

        writeJson(filePath, data);

    }

}

module.exports = StorageService;