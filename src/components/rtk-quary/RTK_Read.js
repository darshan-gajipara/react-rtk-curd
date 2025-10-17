import React from 'react'
import { useDeleteStudentMutation, useGetStudentsQuery } from '../../features/userDetailSlice'
import { Link } from 'react-router-dom'

const RTK_Read = () => {

    const { data: rtkData } = useGetStudentsQuery()
    const [deleteStudent] = useDeleteStudentMutation();

    const handleDelete = (id) => {
        const confirm = window.confirm("Are You Sure, You want to delete this data ?")
        if (confirm) {
            deleteStudent(id)
        }
    }

    return (
        <div>
            <Link to={"/rtk-create"} className='btn btn-primary' >+Add</Link>
            <div className='d-flex flex-row justify-content-center align-items-center'>
                <table className="table table-striped table-hover">
                    <thead>
                        <tr>
                            <th scope="col">Id</th>
                            <th scope="col">Name</th>
                            <th scope="col">Email</th>
                            <th scope="col">Age</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rtkData &&
                            rtkData.map((ele) => (
                                <tr key={ele.id}>
                                    <th scope="row">{ele.id}</th>
                                    <td>{ele.name}</td>
                                    <td>{ele.email}</td>
                                    <td>{ele.age}</td>
                                    <td>
                                        {/* <button className="btn btn-info mx-2">view</button> */}
                                        <Link to={`/rtk-edit/${ele.id}`} className="btn btn-primary mx-2">Edit</Link>
                                        <Link onClick={() => handleDelete(ele.id)} className="btn btn-danger mx-2">Delete</Link>
                                    </td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default RTK_Read
