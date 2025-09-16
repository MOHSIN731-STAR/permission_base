const mongoose = require("mongoose");

const infoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,     
  },
  contact: {
    type: String,
    required: true,
  
  },
  number: {
    type: String,  
    required: true,
   
  },
  address: {
    type: String,
    required: true,
  
  },
   user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

module.exports = mongoose.model("Info", infoSchema);
