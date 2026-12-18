
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Css/DoTask.css";

function DoTask() {

  const [todos, setTodos] = useState([]);

  const navigate = useNavigate();

  const API = "http://localhost:8080/api/todos";

  // Get all todos
  const getTodos = async () => {
    try {
      const response = await axios.get(API);
      setTodos(response.data);
    } catch (error) {
      console.log(error);
      alert("Unable to fetch Todos");
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

  // Delete todo
  const deleteTodo = async (id) => {

    if (window.confirm("Are you sure you want to delete this Todo?")) {

      try {
        await axios.delete(`${API}/${id}`);

        alert("Todo Deleted Successfully");

        getTodos();

      } catch (error) {
        console.log(error);
        alert("Unable to delete Todo");
      }
    }
  };

  return (
    <div className="list-container">

      <div className="list-header">

        <h1>My Todo List</h1>

        <button
          className="add-btn"
          onClick={() => navigate("/")}
        >
          + Add New Todo
        </button>

      </div>

      <div className="todo-list">

        {todos.length === 0 ? (

          <h3>No Todos Found</h3>

        ) : (

          todos.map((todo) => (

            <div className="todo-item" key={todo.id}>

              <div className="todo-details">

                <h2>{todo.title}</h2>

                <p>{todo.description}</p>

              </div>

              <div className="action-buttons">

                <button
                  className="edit-btn"
                  onClick={() => navigate(`/edit/${todo.id}`)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteTodo(todo.id)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default DoTask;
