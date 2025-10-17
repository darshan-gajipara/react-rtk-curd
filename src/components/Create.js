import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { addTest, createUser } from '../features/userDetailSlice';
import { useForm } from "react-hook-form";

const Create = () => {

    const [users, setUsers] = useState({})
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { register, handleSubmit,reset, formState: { errors } } = useForm();

    const getUserData = (e) => {
        setUsers({ ...users, [e.target.name]: e.target.value });
    };

    const handleSubmitt = (e) => {
        // e.preventDefault();
        console.log("users...", users);
        dispatch(createUser(users));
        dispatch(addTest(users));
        // addStudent(users);
        reset();
        navigate("/");
    };

    return (
        <div className='d-flex w-100 vh-100 justify-content-center align-items-center bg-light'>
            <div className='w-50 border bg-white shadow px-5 pt-3 pb-5 rounded'>
                <h2 className="my-2">Fill the data</h2>
                <form onSubmit={handleSubmit(handleSubmitt)} >
                    <div className="mb-3">
                        <label className="form-label">Name:</label>
                        <input
                            type="text"
                            {...register("name", { required: true, maxLength: 30 })}
                            aria-invalid={errors.name ? "true" : "false"}
                            name="name"
                            className="form-control"
                            onChange={getUserData}
                        />
                        {errors.name?.type === 'required' && <p role="alert" className='text-danger'> Name is required</p>} 
                        {errors.name?.type === 'maxLength' && <p role="alert" className='text-danger'> Name should under 30 words</p>}
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Email:</label>
                        <input
                            type="email"
                            {...register("email", {
                                required:true, pattern: {
                                    value: /^\S+@\S+\.\S+$/,
                                    message: "Entered value does not match email format"
                                }
                            })}
                            name="email"
                            className="form-control"
                            onChange={getUserData}
                        />
                        {errors.email?.type === 'required' && <p role="alert" className='text-danger'> Email is required</p>} 
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Age:</label>
                        <input
                            type="text"
                            name="age"
                            {...register("age", {required:true})}
                            className="form-control"
                            onChange={getUserData}
                        />
                        {errors.age?.type === 'required' && <p role="alert" className='text-danger'> Age is required</p>} 
                    </div>
                    <label className="form-label">Gender:</label>

                    <div className='d-flex flex-row gap-3'>
                        <div className="mb-3">
                            <input
                                className="form-check-input"
                                name="gender"
                                {...register("gender",{required:true})}
                                value="Male"
                                type="radio"
                                onChange={getUserData}
                            />
                            <label className="form-check-label px-2">Male</label>
                        </div>
                        <div className="mb-3">
                            <input
                                className="form-check-input"
                                name="gender"
                                {...register("gender",{required:true})}
                                value="Female"
                                onChange={getUserData}
                                type="radio"
                            />
                            <label className="form-check-label px-2">Female</label>
                        </div>
                    </div>
                        {errors.gender?.type === 'required' && <p role="alert" className='text-danger'> Gender is required</p>} 

                    <button type="submit" className="btn btn-primary">
                        Submit
                    </button>
                    <Link to={"/"} className="btn btn-danger mx-3">Cancle</Link>
                </form>
            </div>
        </div>
    )
}

export default Create
