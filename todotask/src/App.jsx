import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import CreateTask from "./component/createtask";
import DoTask from "./component/dotask";
import EditTodo from "./component/editTodo";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Display all tasks */}
        <Route path="/" element={<CreateTask />} />

        {/* Display todo list */}
        <Route path="/add" element={<DoTask />} />

        {/* Edit existing todo */}
        <Route path="/edit/:id" element={<EditTodo />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;