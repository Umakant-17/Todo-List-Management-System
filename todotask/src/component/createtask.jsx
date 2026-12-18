
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Css/Createtask.css";

function Createtask() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const API = "http://localhost:8080/api/todos";

  const saveTodo = async (e) => {
    e.preventDefault();

    const todo = { title, description };

    try {
      await axios.post(API, todo);

      setMessage("Todo Added Successfully!");

      setTitle("");
      setDescription("");

    } catch (error) {
      console.log(error);
      setMessage("Unable to add Todo!");
    }
  };

  return (
    <div className="todo-container">

      <div className="todo-card">

        <h1>Add Todo</h1>
        <p className="subtitle">Create your new task</p>

        {message && (
          <div className="success-message">
            {message}
          </div>
        )}

        <form onSubmit={saveTodo}>

          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              placeholder="Enter Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              placeholder="Enter Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="save-btn">
            Save Todo
          </button>

        </form>

        <button
          className="view-btn"
          onClick={() => navigate("/add")}
        >
          View Todo List
        </button>

      </div>

    </div>
  );
}

export default Createtask;
