const priorityWeight = {
    placement: 3,
    result: 2,
    event: 1
};

const sortNotifications = (notifications) => {
    return notifications
        .sort((a, b) => {
            const weightDiff =
                (priorityWeight[b.type] || 0) -
                (priorityWeight[a.type] || 0);

            if (weightDiff !== 0) return weightDiff;

            return new Date(b.timestamp) - new Date(a.timestamp);
        })
        .slice(0, 10);
};

module.exports = sortNotifications;