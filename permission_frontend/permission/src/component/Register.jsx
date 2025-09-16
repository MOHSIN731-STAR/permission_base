import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const Register = () => {
    const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "user",
    permissions: [],
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Checkbox handle karna
  const handlePermissionChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      // add permission
      setFormData({
        ...formData,
        permissions: [...formData.permissions, value],
      });
    } else {
      // remove permission
      setFormData({
        ...formData,
        permissions: formData.permissions.filter((perm) => perm !== value),
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/auth/register", formData);
      setMessage(res.data.message);
       setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error occurred");
    }
  };

  const permissionList = ["get", "post_create", "delete_post", "editor"];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          className="w-full mb-3 px-3 py-2 border rounded"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full mb-3 px-3 py-2 border rounded"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full mb-3 px-3 py-2 border rounded"
          required
        />

        {/* Single Role Select */}
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full mb-3 px-3 py-2 border rounded"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
          <option value="editor">Editor</option>
          <option value="get">GET</option>
          <option value="post_create">POST</option>
          <option value="delete_post">DELETE</option>
        </select>

        {/* Multiple Permissions with Checkboxes */}
        <div className="mb-3">
          <p className="font-semibold mb-2">Permissions:</p>
          {permissionList.map((perm) => (
            <label key={perm} className="flex items-center mb-1">
              <input
                type="checkbox"
                value={perm}
                checked={formData.permissions.includes(perm)}
                onChange={handlePermissionChange}
                className="mr-2"
              />
              {perm}
            </label>
          ))}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          Register
        </button>

        {/* Selected Permissions ka preview */}
        {formData.permissions.length > 0 && (
          <p className="mt-2 text-sm text-gray-600">
            Selected: {formData.permissions.join(", ")}
          </p>
        )}

        {message && <p className="mt-4 text-center">{message}</p>}
      </form>
    </div>
  );
};

export default Register;
