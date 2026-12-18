
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "./Css/Edittask.css";

function EditTodo() {

  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  const API = "http://localhost:8080/api/todos";

  // Get todo by ID
  useEffect(() => {

    axios.get(`${API}/${id}`)
      .then((response) => {
        setTitle(response.data.title);
        setDescription(response.data.description);
      })
      .catch((error) => {
        console.log(error);
        alert("Unable to fetch Todo");
      });

  }, [id]);

  // Update todo
  const updateTodo = async (e) => {

    e.preventDefault();

    const todo = {
      title: title,
      description: description
    };

    try {
      await axios.put(`${API}/${id}`, todo);

      alert("Todo Updated Successfully");

      navigate("/add");

    } catch (error) {
      console.log(error);
      alert("Unable to update Todo");
    }
  };

  return (
    <div className="edit-container">

      <div className="edit-card">

        <h1>Edit Todo</h1>

        <p className="edit-subtitle">
          Update your task details
        </p>

        <form onSubmit={updateTodo}>

          <div className="edit-form-group">

            <label>Task Title</label>

            <input
              type="text"
              placeholder="Enter Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

          </div>

          <div className="edit-form-group">

            <label>Description</label>

            <textarea
              placeholder="Enter Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />

          </div>

          <button type="submit" className="update-btn">
            Update Todo
          </button>

        </form>

        <button
          className="back-btn"
          onClick={() => navigate("/add")}
        >
          Back to Todo List
        </button>

      </div>

    </div>
  );
}

export default EditTodo;
