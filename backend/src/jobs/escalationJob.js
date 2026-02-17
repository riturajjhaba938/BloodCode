const Request = require('../models/Request');

const checkEscalations = async () => {
    // Logic to be called by a cron job
    console.log('Running escalation check...');
    const threshold = new Date(Date.now() - 30 * 60 * 1000); // 30 mins ago

    try {
        const staleRequests = await Request.find({
            status: 'Pending',
            updatedAt: { $lt: threshold }
        });

        for (const req of staleRequests) {
            req.status = 'Escalated';
            req.escalation_level += 1;
            await req.save();
            console.log(`Request ${req._id} escalated.`);

            // TODO: Integrate Push Notification Service here
            // sendNotificationToRole('Manager', `Alert: Request #${req._id} escalated!`);
        }
    } catch (error) {
        console.error('Escalation job error:', error);
    }
};

module.exports = checkEscalations;
