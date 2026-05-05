import axiosInstance from './axiosConfig.js';

/**
 * Fetch all rooms. If checkIn + checkOut are provided,
 * only rooms available in that date range are returned.
 *
 * @param {string|null} checkIn  - ISO date string e.g. "2025-10-13"
 * @param {string|null} checkOut - ISO date string e.g. "2025-10-15"
 */
export async function getRooms(checkIn = null, checkOut = null) {
    const params = {};
    if (checkIn) params.checkIn = checkIn;
    if (checkOut) params.checkOut = checkOut;

    const response = await axiosInstance.get('/rooms', { params });
    return response.data;
}

export async function getRoomById(id) {
    const response = await axiosInstance.get(`/rooms/${id}`);
    return response.data;
}
