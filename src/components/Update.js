import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { updateTest, updateUser } from '../features/userDetailSlice';
import { useForm } from "react-hook-form";

const Update = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { users } = useSelector((state) => state.app);

    const { register, handleSubmit, setValue, formState: { errors } } = useForm();

    useEffect(() => {
        if (id) {
            const singleUser = users.find((ele) => ele.id === id);
            if (singleUser) {
                setValue("id", singleUser.id);
                setValue("name", singleUser.name);
                setValue("email", singleUser.email);
                setValue("age", singleUser.age);
                setValue("gender", singleUser.gender);
            }
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const handleUpdate = (data) => {
        dispatch(updateUser(data));
        dispatch(updateTest(data));
        navigate("/");
    };

    return (
        <div className='d-flex w-100 vh-100 justify-content-center align-items-center bg-light'>
            <div className='w-50 border bg-white shadow px-5 pt-3 pb-5 rounded'>
                <h2 className="my-2">Edit the data</h2>
                <form onSubmit={handleSubmit(handleUpdate)}>
                    <div className="mb-3">
                        <label className="form-label">Name:</label>
                        <input
                            type="text"
                            {...register("name", { required: "Name is required", maxLength: 30 })}
                            className="form-control"
                        />
                        {errors.name && <p className='text-danger'>{errors.name.message}</p>}
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Email:</label>
                        <input
                            type="email"
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^\S+@\S+\.\S+$/,
                                    message: "Invalid email format"
                                }
                            })}
                            className="form-control"
                        />
                        {errors.email && <p className='text-danger'>{errors.email.message}</p>}
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Age:</label>
                        <input
                            type="text"
                            {...register("age", { required: "Age is required" })}
                            className="form-control"
                        />
                        {errors.age && <p className='text-danger'>{errors.age.message}</p>}
                    </div>
                    <label className="form-label">Gender:</label>
                    <div className='d-flex flex-row gap-3'>
                        <div className="mb-3">
                            <input
                                className="form-check-input"
                                {...register("gender", { required: "Gender is required" })}
                                value="Male"
                                type="radio"
                            />
                            <label className="form-check-label">Male</label>
                        </div>
                        <div className="mb-3">
                            <input
                                className="form-check-input"
                                {...register("gender", { required: "Gender is required" })}
                                value="Female"
                                type="radio"
                            />
                            <label className="form-check-label">Female</label>
                        </div>
                    </div>
                    {errors.gender && <p className='text-danger'>{errors.gender.message}</p>}

                    <button type="submit" className="btn btn-primary">
                        Update
                    </button>
                    <Link to={"/"} className="btn btn-danger mx-3">Cancel</Link>
                </form>
            </div>
        </div>
    );
};

export default Update;
