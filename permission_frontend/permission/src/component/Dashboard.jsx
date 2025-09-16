import React, { useEffect, useState } from "react";
import axios from "axios";

const InfoPage = () => {
  const [posts, setPosts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(""); 
  const [selectedPost, setSelectedPost] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    contact: "",
    number: "",
    address: "",
  });
  const [message, setMessage] = useState(""); // 
  const token = localStorage.getItem("token");
  const isAuthenticated = !!token; 
  // Fetch all posts
  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/perpath/gets", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Input handler
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Open modal
  const openModal = (type, post = null) => {
    if (!isAuthenticated) {
      setMessage("You don’t have permission!");
      return;
    }
    setModalType(type);
    setSelectedPost(post);
    setFormData(
      post
        ? {
            title: post.title,
            contact: post.contact,
            number: post.number,
            address: post.address,
          }
        : { title: "", contact: "", number: "", address: "" }
    );
    setShowModal(true);
  };

  // Close modal
  const closeModal = () => {
    setShowModal(false);
    setSelectedPost(null);
  };

  // Submit form
const handleSubmit = async () => {
  if (!isAuthenticated) {
    setMessage(" You don’t have permission!");
    return;
  }

  try {
    if (modalType === "add") {
      const res = await axios.post("http://localhost:5000/perpath/posts", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      // Update posts locally
      setPosts((prev) => [...prev, res.data]);
      setMessage("Post added successfully!");
    } else if (modalType === "edit") {
      const res = await axios.put(
        `http://localhost:5000/perpath/edits/${selectedPost._id}`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // Update posts locally
      setPosts((prev) =>
        prev.map((p) => (p._id === selectedPost._id ? res.data : p))
      );
      setMessage("Post updated successfully!");
    } else if (modalType === "delete") {
      await axios.delete(
        `http://localhost:5000/perpath/deletes/${selectedPost._id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // Remove post from state
      setPosts((prev) => prev.filter((p) => p._id !== selectedPost._id));
      setMessage("Post deleted successfully!");
    }

    closeModal();
  } catch (err) {
    console.error(err);
    setMessage(err.response?.data?.message || "Error occurred!");
  }
};


  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Info Posts</h1>

      {/* Message */}
      {message && (
        <div className="mb-4 p-2 rounded bg-gray-100 text-center">{message}</div>
      )}

      {/* Add button */}
      <button
        onClick={() => openModal("add")}
        className="mb-4 px-4 py-2 rounded bg-green-600 text-white"
      >
        Add Post
      </button>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Title</th>
            <th className="p-2 border">Contact</th>
            <th className="p-2 border">Number</th>
            <th className="p-2 border">Address</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((p) => (
            <tr key={p._id} className="border">
              <td className="p-2 border">{p.title}</td>
              <td className="p-2 border">{p.contact}</td>
              <td className="p-2 border">{p.number}</td>
              <td className="p-2 border">{p.address}</td>
              <td className="p-2 border space-x-2">
                <button
                  onClick={() => openModal("edit", p)}
                  className="px-2 py-1 rounded bg-blue-600 text-white"
                >
                  Edit
                </button>
                <button
                  onClick={() => openModal("delete", p)}
                  className="px-2 py-1 rounded bg-red-600 text-white"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4 capitalize">{modalType} Post</h2>

            {modalType === "delete" ? (
              <p>Are you sure you want to delete this post?</p>
            ) : (
              <>
                <input
                  name="title"
                  placeholder="Title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full mb-2 p-2 border rounded"
                />
                <input
                  name="contact"
                  placeholder="Contact"
                  value={formData.contact}
                  onChange={handleChange}
                  className="w-full mb-2 p-2 border rounded"
                />
                <input
                  name="number"
                  placeholder="Number"
                  value={formData.number}
                  onChange={handleChange}
                  className="w-full mb-2 p-2 border rounded"
                />
                <input
                  name="address"
                  placeholder="Address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full mb-2 p-2 border rounded"
                />
              </>
            )}

            <div className="flex justify-end mt-4 space-x-2">
              <button
                onClick={closeModal}
                className="bg-gray-500 text-white px-3 py-1 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="bg-green-600 text-white px-3 py-1 rounded"
              >
                {modalType === "delete" ? "Yes, Delete" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InfoPage;
