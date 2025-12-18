import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Get auth token from localStorage
const getAuthHeader = () => {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
};

export const notificationService = {
    // Get all notifications
    async getNotifications() {
        const response = await axios.get(`${API_URL}/notifications`, {
            headers: getAuthHeader()
        });
        return response.data;
    },

    // Get unread count
    async getUnreadCount() {
        const response = await axios.get(`${API_URL}/notifications/unread`, {
            headers: getAuthHeader()
        });
        return response.data.count;
    },

    // Mark as read
    async markAsRead(id) {
        const response = await axios.put(
            `${API_URL}/notifications/${id}/read`,
            {},
            { headers: getAuthHeader() }
        );
        return response.data;
    },

    // Mark all as read
    async markAllAsRead() {
        const response = await axios.put(
            `${API_URL}/notifications/mark-all-read`,
            {},
            { headers: getAuthHeader() }
        );
        return response.data;
    },

    // Delete notification
    async deleteNotification(id) {
        const response = await axios.delete(`${API_URL}/notifications/${id}`, {
            headers: getAuthHeader()
        });
        return response.data;
    }
};
