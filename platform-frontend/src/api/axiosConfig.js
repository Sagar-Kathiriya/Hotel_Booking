import axios from "axios";

const axiosInstance = axios.create(
    {
        baseURL: 'http://localhost:8080/api',
        headers: {
            'Content-Type': 'application/json'
        },
        timeout: 15000  // 15 seconds
    }
);

export default axiosInstance;