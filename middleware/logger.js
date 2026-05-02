const fs = require("fs");

const loggerMiddleware = (req, res, next) => {
    const start = Date.now();

    res.on("finish", () => {
        const log = {
            method: req.method,
            url: req.originalUrl,
            status: res.statusCode,
            time: `${Date.now() - start}ms`,
            timestamp: new Date().toISOString()
        };

        console.log(log);
        fs.appendFileSync("logs.txt", JSON.stringify(log) + "\n");
    });

    next();
};

module.exports = loggerMiddleware;