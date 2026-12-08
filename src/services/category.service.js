import http from "../config/http";

export const findAllCategoriesService = async () => {
    const response = await http.get("/categories");
    return response.data;
}

export const createCategoryService = async (data) => {
    const response = await http.post("/categories", data);
    return response.data;
}

export const findCategoryByIdService = async (id) => {
    const response = await http.get(`/categories/${id}`);
    return response.data;
}

export const updateCategoryService = async (id, data) => {
    const response = await http.put(`/categories/${id}`, data);
    return response.data;
}

export const deleteCategoryService = async (id) => {
    const response = await http.delete(`/categories/${id}`);
    return response.data;
}