import axios from "axios";
import { mockRegister, mockLogin } from './mockBackend'; 

// 后端访问的基础地址
axios.defaults.baseURL = "http://127.0.0.1:5000";

// Add a request interceptor to include the JWT token in the headers
axios.interceptors.request.use(
    (config) => {
        // Retrieve the token from localStorage
        const token = localStorage.getItem('token');
        if (token) {
            // Attach the token to the Authorization header if it exists
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// You can also handle the token expiration globally, for example:
axios.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            // Handle token expiration (e.g., redirect to login page)
            localStorage.removeItem('token'); // Clear the expired token
            window.location.href = '/login';  // Redirect to login page
        }
        return Promise.reject(error);
    }
);


export const getAction = (url, params) => {
    return axios({
        url: url,
        method: 'get',
        params
    })
}

export const postAction = (url, data) => {
    if (url === "/register") {
        // 确保将name和dateOfBirth字段作为fullName和birthday传递给mockRegister
        const registrationData = {
            ...data,
            fullName: data.name,
            birthday: data.dateOfBirth
        };
        return mockRegister(registrationData);
    } else if (url === "/login" || url === "/auth/login") {
        // 允许使用/login或/auth/login路径
        return mockLogin(data);
    } else {
        return axios({
            url: url,
            method: 'post',
            data
        });
    }
}

// export const postAction = (url, data) => {
//     return axios({
//         url: url,
//         method: 'post',
//         data
//     })
// }

export const putAction = (url, data) => {
    return axios({
        url: url,
        method: 'put',
        data
    })
}

export const deleteAction = (url, params) => {
    return axios({
        url: url,
        method: 'delete',
        params
    })
}