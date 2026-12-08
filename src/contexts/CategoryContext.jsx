import { createContext, useContext, useState } from "react";
import { createCategoryService, deleteCategoryService, findAllCategoriesService, findCategoryByIdService, updateCategoryService } from "../services/category.service";

const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {

    const [categories, setCategories] = useState([]);
    const [error, setError] = useState(null);

    const findAllCategories = async () => {
        try {
            const data = await findAllCategoriesService();
            setCategories(data);
        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    };

    const createCategory = async (data) => {
        try {
            const newCategory = await createCategoryService(data);
            return newCategory;
        } catch (error) {
            console.error("Error creating category:", error);
            setError(error.response?.data?.message || "Error creating category");
            throw error;
        }
    };

    const findCategoryById = (id) => {
        try {
            const data = findCategoryByIdService(id);
            return data;
        } catch (error) {
            console.error("Error finding category by ID:", error);
            throw error;
        }
    };


    const updateCategory = async (id, data) => {
        try {
            const updatedCategory = await updateCategoryService(id, data);
            return updatedCategory;
        } catch (error) {
            console.error("Error updating category:", error);
            setError(error.response?.data?.message || "Error updating category");
            throw error;
        }
    };

    const deleteCategory = async (id) => {
        try {
            await deleteCategoryService(id);
            setCategories(categories.filter(category => category.id !== id));
        } catch (error) {
            console.error("Error deleting category:", error);
            setError(error.response?.data?.message || "Error deleting category");
            throw error;
        }
    };

    return (
        <CategoryContext.Provider value={{
            categories,
            error,

            findAllCategories,
            createCategory,
            findCategoryById,
            updateCategory,
            deleteCategory
        }}>
            {children}
        </CategoryContext.Provider>
    )
}

export const useCategory = () => {
    const context = useContext(CategoryContext);
    if (!context) {
        throw new Error("useCategory must be used within a CategoryProvider");
    }
    return context;
}