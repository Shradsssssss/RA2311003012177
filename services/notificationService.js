const axios = require("axios");

const fetchNotifications = async () => {
    try {
        const response = await axios.get(
            "http://20.207.122.201/evaluation-service/notification",
            {
                headers: { Authorization: "QkbpxH" }
            }
        );
        return response.data;
    } catch (error) {
        console.log("Using fallback data...");

        // 🔥 fallback dummy data (VERY IMPORTANT)
        return [
            {
                id: 1,
                type: "placement",
                message: "Google hiring drive",
                timestamp: new Date().toISOString()
            },
            {
                id: 2,
                type: "result",
                message: "Mid sem results announced",
                timestamp: new Date().toISOString()
            },
            {
                id: 3,
                type: "event",
                message: "Tech fest tomorrow",
                timestamp: new Date().toISOString()
            }
        ];
    }
};

module.exports = fetchNotifications;