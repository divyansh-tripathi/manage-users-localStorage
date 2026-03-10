import React from "react";
import Form from "./Components/form";
import Form1 from "./Components/Form1";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AddUser from "./Components/AddUser";
const App = () => {
  return (
    <div className=" mx-auto">
      <Router>
        
        <Routes>
          <Route path="/" element={<AddUser />} />
          <Route path="/home" element={<Form />} />
        </Routes>
      </Router>
      {/* <Form /> */}
      {/* <Form1/> */}
    </div>
  );
};

export default App;
