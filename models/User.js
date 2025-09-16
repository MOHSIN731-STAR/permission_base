
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["admin","get","delete_post", "editor","post_create", "user"], default: "user" },
  permissions: [{ type: String }] 
});

module.exports = mongoose.model("User", userSchema);
