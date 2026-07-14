import axios from 'axios';

export const axiosInstance = axios.create({
    baseURL: 'https://6a5472798547b9f7111c45e1.mockapi.io/api/v1',
    timeout: 5000,
    headers: { 
        'Content-Type': 'application/json',
    }
    },
);
