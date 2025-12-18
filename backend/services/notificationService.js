import cron from 'node-cron';
import Hearing from '../models/Hearing.js';
import Notification from '../models/Notification.js';
import User from '../models/User.js';

// Helper function to format date for comparison
function isTomorrow(date) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    const nextDay = new Date(tomorrow);
    nextDay.setDate(nextDay.getDate() + 1);

    const checkDate = new Date(date);
    checkDate.setHours(0, 0, 0, 0);

    return checkDate >= tomorrow && checkDate < nextDay;
}

// Function to check and create notifications for upcoming hearings
async function checkUpcomingEvents() {
    try {
        console.log('🔔 Running notification check...');

        // Find all hearings
        const allHearings = await Hearing.find().populate('case');

        // Filter hearings happening tomorrow
        const upcomingHearings = allHearings.filter(hearing => isTomorrow(hearing.date));

        if (upcomingHearings.length === 0) {
            console.log('✅ No upcoming events for tomorrow');
            return;
        }

        console.log(`📅 Found ${upcomingHearings.length} hearing(s) tomorrow`);

        // Get all users to notify
        const users = await User.find();

        // Create notifications for each user for each upcoming hearing
        for (const hearing of upcomingHearings) {
            for (const user of users) {
                // Check if notification already exists
                const existingNotification = await Notification.findOne({
                    user: user._id,
                    type: 'hearing',
                    relatedId: hearing._id,
                    createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } // Created in last 24 hours
                });

                if (!existingNotification) {
                    const hearingDate = new Date(hearing.date);
                    const timeString = hearingDate.toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit'
                    });

                    await Notification.create({
                        user: user._id,
                        title: '📅 Hearing Tomorrow',
                        message: `${hearing.title} - ${timeString}`,
                        type: 'hearing',
                        relatedId: hearing._id
                    });

                    console.log(`✅ Created notification for ${user.name} - ${hearing.title}`);
                }
            }
        }

        console.log('🎉 Notification check completed');
    } catch (error) {
        console.error('❌ Error in notification service:', error);
    }
}

// Initialize the cron job - runs daily at midnight
export function initNotificationService() {
    console.log('🚀 Initializing notification service...');

    // Run at midnight every day (0 0 * * *)
    cron.schedule('0 0 * * *', () => {
        console.log('⏰ Cron job triggered at midnight');
        checkUpcomingEvents();
    });

    console.log('✅ Notification service initialized - will run daily at midnight');

    // Also run immediately on startup for testing
    console.log('🧪 Running initial check...');
    checkUpcomingEvents();
}

// Export for manual triggering (useful for testing)
export { checkUpcomingEvents };
