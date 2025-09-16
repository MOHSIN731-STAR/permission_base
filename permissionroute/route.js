const express = require("express");
const authMiddleware = require("../middleware/auth");
const checkPermission = require("../middleware/checkPermission");
const Info = require("../models/Info");

const router = express.Router();

router.get("/gets",authMiddleware, async(req, res) => {
try{
  const info = await Info.find();
  res.status(200).json(info);
} catch (err) {
  res.status(500).json({ error: err.message });
}
 
});


router.post("/posts", authMiddleware, checkPermission("post_create"), async(req, res) => {
  try{
  const { title, contact, number, address } = req.body;
 if (!title || !contact || !number || !address) {
    return res.status(400).json({ message: "All fields are required" });
  } 
  const post = new Info({ title, contact, number, address,user: req.user._id });
  await post.save();
  
  res.status(200).json({ message: "Post created successfully" });
} catch (err) {
  res.status(500).json({ error: err.message });
}
});
router.put("/edits/:id", authMiddleware, checkPermission("editor"), async(req, res) => {
 try{
  const { title, contact, number, address } = req.body;
 
  const post = await Info.findOneAndUpdate({ _id: req.params.id }, { title, contact, number, address }, { new: true });
 

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
   res.status(200).json({ message: "Post updated successfully" });
 } catch (err) {
  res.status(500).json({ error: err.message });
}


});
router.delete("/deletes/:id", authMiddleware, checkPermission("delete_post"), async(req, res) => {
  const post = await Info.findOneAndDelete({ _id: req.params.id });
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
  res.status(200).json({ message: "Post deleted successfully" });
});


module.exports = router;
