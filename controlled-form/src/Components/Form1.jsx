import React, { useState } from "react";

const Form1 = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted");
    console.log("Your Data", formData);

    let users = JSON.parse(localStorage.getItem("users")) || [];

    users.push({ ...formData, id: Math.random() });
    console.log(users);
    localStorage.setItem("users", JSON.stringify(users));

    setFormData({
      username: "",
      email: "",
      password: "",
    });
  };

  return (
    <>
      <div>
        <h1>Learn Contrplled Forms</h1>
        <p>Manage Multiole input with single state</p>
        <form className="border p-4 text-center rounded mt-4">
          <input
            className="border border-gray-500 hover:border-l-blue-500 hover:border-l-4 px-1 rounded"
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter userame"
          />
          <br />
          <br />
          <input
            className="border border-gray-500 hover:border-l-blue-500 hover:border-l-4 px-1 rounded"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter Email"
          />
          <br />
          <br />
          <input
            className="border border-gray-500 hover:border-l-blue-500 hover:border-l-4 px-1 rounded"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter Password"
          />
          <br />
          <br />
          <button
            type="button"
            className="border py-2 px-4 rounded text-white bg-blue-600 text-xl hover:cursor-pointer"
            onClick={handleSubmit}
          >
            submit
          </button>
        </form>
      </div>
    </>
  );
};

export default Form1;
