const express = require("express");
const logger = require("./middleware/logger");
const auth = require("./middleware/auth");
const fetchNotifications = require("./services/notificationService");
const sortNotifications = require("./utils/priority");

const app = express();

app.use(logger);

app.get("/notifications", auth, async (req, res) => {
    const data = await fetchNotifications();
    const sorted = sortNotifications(data);
    res.json(sorted);
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});