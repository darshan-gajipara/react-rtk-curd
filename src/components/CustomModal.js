import React from "react";
import { useSelector } from "react-redux";
import "./CustomModal.css";

const CustomModal = ({ id, setShowPopup }) => {

    const allusers = useSelector((state) => state.app.users);
    const singleUser = allusers.filter((ele) => ele.id === id);
    console.log("singleuser", singleUser);

    return (
        <div className="modalBackground">
            <div className="modalContainer">
                <div className="d-flex justify-content-end align-items-center">
                    <button onClick={() => setShowPopup(false)} className="btn btn-danger d-flex flex-row justify-content-end">Close</button>
                </div>
                <label className="form-check-label">Name:</label>
                <p><strong>{singleUser[0].name}</strong></p>
                <label className="form-check-label">Email:</label>
                <p><strong>{singleUser[0].email}</strong></p>
                <label className="form-check-label">Age:</label>
                <p><strong>{singleUser[0].age}</strong></p>
                <label className="form-check-label">Gender:</label>
                <p><strong>{singleUser[0].gender}</strong></p>
            </div>
        </div>
    );
};

export default CustomModal;