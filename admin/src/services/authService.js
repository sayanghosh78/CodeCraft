import API from "../lib/axios"

export const loginAdmin = (data) => {
    return API.post("/auth/admin/login", data)
};

export const getCurrentAdmin = () => {
    return API.get("/auth/admin/me")
};

export const logoutAdmin = () => {
    return API.post("/auth/admin/logout")
};