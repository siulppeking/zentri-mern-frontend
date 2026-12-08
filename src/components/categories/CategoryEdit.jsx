import { useForm } from "react-hook-form";
import { useCategory } from "../../contexts/CategoryContext";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";

export const CategoryEdit = () => {

    const navigate = useNavigate();

    const { id } = useParams();

    const { findCategoryById, updateCategory, loading, error } = useCategory();

    const { register, handleSubmit, setValue, formState: { errors } } = useForm();

    const onSubmit = async (data) => {
        const result = await updateCategory(id, data);
        if (result) {
            navigate("/category");
        }
    };

    useEffect(() => {
        const fetchCategory = async () => {
            const category = await findCategoryById(id);
            if (category) {
                setValue("name", category.name);
                setValue("description", category.description);
            }
        };
        fetchCategory();
    }, [id, findCategoryById, setValue]);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            {
                error && <p style={{ color: 'red' }}>{error}</p>
            }
            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name"

                        {...register("name", {
                            required: "Name is required", minLength: {
                                value: 3,
                                message: "Name must be at least 3 characters"
                            }
                        })} />
                    {
                        errors.name && <span style={{ color: "red" }}>{errors.name.message}</span>
                    }
                </div>
                <div>
                    <label htmlFor="description">Description</label>
                    <textarea id="description" name="description"
                        {...register("description", {
                            required: "Description is required", minLength: {
                                value: 5,
                                message: "Description must be at least 5 characters"
                            }
                        })}
                    ></textarea>
                    {
                        errors.description && <span style={{ color: "red" }}>{errors.description.message}</span>
                    }
                </div>
                <button type="submit">Update Category</button>
                <button type="button" onClick={() => navigate("/category")}>Cancel</button>
            </form>
        </div>
    )
}
