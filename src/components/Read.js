import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { deleteTest, deleteUser, getTest, showUser, useGetStudentsQuery } from '../features/userDetailSlice';
import CustomModal from './CustomModal';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Read = () => {

    const dispatch = useDispatch();
    const { users, loading, searchData } = useSelector((state) => state.app)
    const [radioData, setRadioData] = useState("");
    const [id, setId] = useState();
    const [showPopup, setShowPopup] = useState(false);
    const { data: rtkData } = useGetStudentsQuery()
    console.log("rtkData", rtkData)
    
    
    useEffect(() => {
        dispatch(showUser())
        getAllData();
    }, [dispatch])

    const getAllData = () => {
        axios.get('https://67a30a4b409de5ed525725e1.mockapi.io/curd/')
            .then(res => {
                dispatch(getTest(res))
            })
            .catch(err => console.log(err));
    }

    if (loading) {
        return <h1 className='d-flex flex-column justify-content-center align-items-center w-100 vh-100'>Loading....</h1>
    }

    const handleDelete = (id) => {
        const confirm = window.confirm("Are You sure you want to delete this data ?")
        if (confirm) {
            dispatch(deleteUser(id))
            dispatch(deleteTest(id))
        }
    }

    return (
        <div className='d-flex flex-column justify-content-center align-items-center'>
            {showPopup && (
                <CustomModal
                    id={id}
                    showPopup={showPopup}
                    setShowPopup={setShowPopup}
                />
            )}
            {/* <div>{rtkData && rtkData.map(student => <p key={student.id}>{student.name}</p>)}</div>; */}
            <h2 className='m-3'>All Data</h2>

            <div className='w-75 rounded bg-white border shadow p-4'>
                <div className='d-flex flex-row m-3 gap-3 justify-content-center'>
                    <div>
                        <input
                            className="form-check-input"
                            name="gender"
                            checked={radioData === ""}
                            type="radio"
                            onChange={(e) => setRadioData("")}
                        />
                        <label className="form-check-label">All</label>
                    </div>
                    <div>
                        <input
                            className="form-check-input"
                            name="gender"
                            checked={radioData === "Male"}
                            value="Male"
                            type="radio"
                            onChange={(e) => setRadioData(e.target.value)}
                        />
                        <label className="form-check-label">Male</label>
                    </div>
                    <div>
                        <input
                            className="form-check-input"
                            name="gender"
                            value="Female"
                            checked={radioData === "Female"}
                            type="radio"
                            onChange={(e) => setRadioData(e.target.value)}
                        />
                        <label className="form-check-label">Female</label>
                    </div>
                </div>

                <div className='d-flex flex-row justify-content-center align-items-center'>
                    <table className="table table-striped table-hover">
                        <thead>
                            <tr>
                                <th scope="col">Id</th>
                                <th scope="col">Name</th>
                                <th scope="col">Email</th>
                                <th scope="col">Age</th>
                                <th scope="col">Gender</th>
                                <th scope="col">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users &&
                                users
                                    .filter((ele) => {
                                        if (ele.length === 0) {
                                            return ele
                                        } else {
                                            return (ele.name.toLowerCase()).includes(searchData.toLowerCase())
                                                || (ele.age.toLowerCase()).includes(searchData.toLowerCase())
                                                || (ele.email.toLowerCase()).includes(searchData.toLowerCase())
                                        }
                                    })
                                    .filter((ele) => {
                                        if (radioData === "Male") {
                                            return ele.gender === radioData;
                                        } else if (radioData === "Female") {
                                            return ele.gender === radioData;
                                        } else return ele;
                                    })
                                    .map((ele) => (
                                        <tr key={ele.id}>
                                            <th scope="row">{ele.id}</th>
                                            <td>{ele.name}</td>
                                            <td>{ele.email}</td>
                                            <td>{ele.age}</td>
                                            <td>{ele.gender}</td>
                                            <td>
                                                <button className="btn btn-info mx-2" onClick={() => [setId(ele.id), setShowPopup(true)]}>view</button>
                                                <Link to={`/edit/${ele.id}`} className="btn btn-primary mx-2">Edit</Link>
                                                <Link onClick={() => handleDelete(ele.id)} className="btn btn-danger mx-2">Delete</Link>
                                            </td>
                                        </tr>
                                    ))}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    )
}

export default Read
