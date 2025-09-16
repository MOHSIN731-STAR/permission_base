const express = require("express");
const mongoose = require("mongoose");
const routepath = require("./routePath/route");
const permissionpath = require("./permissionroute/route");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/permissions")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Routes
app.use("/auth", routepath);
app.use("/perpath", permissionpath);

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
