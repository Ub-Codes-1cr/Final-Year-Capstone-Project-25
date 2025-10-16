import axios from "axios";

const isDevelopment = process.env.NODE_ENV === 'development';

const axiosFetch = axios.create({
    baseURL: 'http://localhost:8080/api',
    withCredentials: true
});

// Add request interceptor to handle file uploads
axiosFetch.interceptors.request.use(
    (config) => {
        // Only set Content-Type if it's not FormData
        if (!(config.data instanceof FormData)) {
            config.headers['Content-Type'] = 'application/json';
        }
        
        // Only log in development mode
        if (isDevelopment) {
            console.debug('API Request:', {
                url: `${config.baseURL}${config.url}`,
                method: config.method,
                headers: config.headers
            });
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add response interceptor to handle errors
axiosFetch.interceptors.response.use(
    (response) => {
        if (isDevelopment) {
            console.debug('API Response:', {
                url: `${response.config.baseURL}${response.config.url}`,
                status: response.status
            });
        }
        return response;
    },
    (error) => {
        if (isDevelopment) {
            console.error('API Error:', {
                url: error.config?.baseURL + error.config?.url,
                status: error.response?.status,
                message: error.response?.data?.message || error.message
            });
        }
        
        // Handle specific error cases
        if (error.response?.status === 401) {
            // Clear user state on unauthorized
            localStorage.removeItem('user');
        }
        
        return Promise.reject(error);
    }
);

export default axiosFetch;