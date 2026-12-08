import { useForm } from "react-hook-form";
import { useCategory } from "../../contexts/CategoryContext";
import { useNavigate } from "react-router-dom";

export const CategoryNew = () => {

    const navigate = useNavigate();

    const { createCategory, error } = useCategory();

    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = async (data) => {
        const result = await createCategory(data);
        if (result) {
            navigate("/category");
        }
    };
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
                <button type="submit">Create Category</button>
                <button type="button" onClick={() => navigate("/category")}>Cancel</button>
            </form>
        </div>
    )
}
