import api from "@/core/api/axiosInstance";

const userApi = {
    getUsers: () => api.get(`/User`),
    createUser: (data: any) => api.post(`/User/CreateUser`, data),
    checkEmailAvailibility: (email:string) => api.get(`/User/check-email`, {
        params: { email }
    }),
    checkNicAvailablility: (nic:string) => api.get(`/User/check-nic`, {
        params: { nic }
    }),

    //lookup data
    getUserFormLookUpData: () => api.get(`/LookUp/user-form-data`)
}

export default userApi;