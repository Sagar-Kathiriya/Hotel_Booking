import axiosInstance from './axiosConfig.js';

/**
 * Create a new booking.
 * @param {{ roomId, checkInDate, checkOutDate, guestFirstName, guestLastName }} bookingData
 */
export async function createBooking(bookingData) {
    const response = await axiosInstance.post('/bookings', bookingData);
    return response.data;
}

/**
 * Look up a booking by confirmation number.
 * @param {string} confirmationNumber - e.g. "HSLU-CH-A1B2"
 */
export async function getBookingByConfirmation(confirmationNumber) {
    const response = await axiosInstance.get(`/bookings/${confirmationNumber}`);
    return response.data;
}
