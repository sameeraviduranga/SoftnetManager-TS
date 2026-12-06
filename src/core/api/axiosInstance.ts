import axios,{type AxiosError,type InternalAxiosRequestConfig} from "axios";
import { tokenService } from "../services/tokenService";
import authApi from "../../features/auth/api/authApi";


const baseUrl = import.meta.env.VITE_API_BASE_URL;//"https://localhost:7200/api"

interface RetryableRequest extends InternalAxiosRequestConfig {
    _retry?: boolean;
}

interface FailedRequest {
    resolve: (token: string) => void;
    reject: (error: unknown) => void;
}

const api = axios.create({
    baseURL: baseUrl,
    // headers: {
    //     //"Content-Type": "multipart/form-data"
    // }
});

//======================
//Request interceptor
//======================

api.interceptors.request.use(
    (config) => {
        const token = tokenService.getAccessToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error:unknown) => {
        return Promise.reject(error);
    }
);


//======================
//Refresh Queue
//======================
const processQueue = (error:unknown, token:string|null = null) => {
    failedQueue.forEach((request) => {
        if (error !== null) {
            request.reject(error);
        } else if(token !== null) {
            request.resolve(token);
        }
    });

    failedQueue = [];
}
//======================
//response interceptor
//======================

let isRrefreshing = false;
let failedQueue:FailedRequest[] = [];




api.interceptors.response.use(
    (response) => response,
    async (error:AxiosError) => {
        const originalRequest = error.config as RetryableRequest | undefined;

        if (!originalRequest) {
            return Promise.reject(error);
        }

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            if (isRrefreshing) {
                return new Promise<string>((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                }).then((token) => {
                    originalRequest.headers.Authorization = `Bearer ${token}`;
                    return api(originalRequest);
                });
            }

            isRrefreshing = true;

            try {

                const response = await authApi.post("/Auth/RefreshToken", {
                    RefreshToken: tokenService.getRefreshToken(),
                    ClientId: 'Client1'
                });

                const newAccessToken = response.data.Data.Token;
                const newRefreshToken = response.data.Data.RefreshToken;

                tokenService.setTokens(newAccessToken, newRefreshToken);

                processQueue(null, newAccessToken);

                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                return api(originalRequest);



            } catch (refreshError) {
                processQueue(refreshError);
                tokenService.clearTokens();
                window.location.href = "/login";
                return Promise.reject(refreshError);
            } finally {
                isRrefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);

export default api;