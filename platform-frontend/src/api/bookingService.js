import axiosInstance from './axiosConfig.js';

export async function createBooking(bookingData) {
    const response = await axiosInstance.post('/bookings', bookingData);
    return response.data;
}

export async function getBookingByConfirmation(confirmationNumber) {
    const response = await axiosInstance.get(`/bookings/${confirmationNumber}`);
    return response.data;
}

export async function getMyBookings(email) {
    const response = await axiosInstance.get('/bookings', { params: { email } });
    return response.data;
}

export async function cancelBooking(confirmationNumber, email) {
    await axiosInstance.delete(`/bookings/${confirmationNumber}`, { params: { email } });
}
