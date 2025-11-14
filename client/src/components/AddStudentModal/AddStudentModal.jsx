import React, { useState } from "react";
import "./addStudentModal.css";

const AddStudentModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    class: "",
    address: "",
    fatherName: "",
    motherName: ""
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onSubmit({
      id: formData.id,
      name: formData.name,
      class: formData.class,
      address: formData.address,
      fatherName: formData.fatherName,
      motherName: formData.motherName
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">Add New Student</h2>

        <div className="modal-input-group">
          <label>Student ID</label>
          <input type="text" name="id" onChange={handleChange} />
        </div>

        <div className="modal-input-group">
          <label>Student Name</label>
          <input type="text" name="name" onChange={handleChange} />
        </div>

        <div className="modal-input-group">
          <label>Class</label>
          <input type="text" name="class" onChange={handleChange} />
        </div>

        <div className="modal-input-group">
          <label>Address</label>
          <input type="text" name="address" onChange={handleChange} />
        </div>

        {/* NEW: Father Name */}
        <div className="modal-input-group">
          <label>Father Name</label>
          <input type="text" name="fatherName" onChange={handleChange} />
        </div>

        {/* NEW: Mother Name */}
        <div className="modal-input-group">
          <label>Mother Name</label>
          <input type="text" name="motherName" onChange={handleChange} />
        </div>

        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-submit" onClick={handleSubmit}>
            Add Student
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddStudentModal;
