import { useEffect } from "react";
import { useCategory } from "../contexts/CategoryContext";
import { Link, useNavigate } from "react-router-dom";

export const Category = () => {

    const navigate = useNavigate();

    const { categories, findAllCategories, deleteCategory } = useCategory();

    const handleDelete = async (id) => {
        const confirmDelete = confirm("Are you sure you want to delete this category?");
        if (confirmDelete) {
            await deleteCategory(id);
        }
    };

    const handleEdit = (id) => {
        navigate(`/category-edit/${id}`);
    };

    useEffect(() => {
        findAllCategories();
    }, []);

    return (
        <div>
            <h1>Categories</h1>

            <Link to="/category-new">Add New Category</Link>

            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {categories.map((category, index) => (
                        <tr key={category.id}>
                            <td>{index + 1}</td>
                            <td>{category.name}</td>
                            <td>{category.description}</td>
                            <td>
                                <button onClick={() => handleEdit(category.id)}>Edit</button>
                                <button onClick={() => handleDelete(category.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
