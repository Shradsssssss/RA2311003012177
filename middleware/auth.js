const ACCESS_CODE = "QkbpxH";

const authMiddleware = (req, res, next) => {
    const code = req.headers["authorization"];

    if (!code || code !== ACCESS_CODE) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    next();
};

module.exports = authMiddleware;