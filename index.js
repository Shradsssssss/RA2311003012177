const express = require("express");
const cors = require("cors");
const fetchNotifications = require("./services/notificationService");
const sortNotifications = require("./utils/priority");
const auth = require("./middleware/auth");
const logger = require("./middleware/logger");

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);

app.get("/notifications", auth, async (req, res) => {
  try {
    const data = await fetchNotifications();
    const sorted = sortNotifications(data);
    res.status(200).json(sorted);
  } catch (e) {
    res.status(500).json({ message: "error" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});