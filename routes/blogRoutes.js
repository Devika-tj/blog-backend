const express=require('express')
const router= express.Router();
const blogSchema = require('../model/blogdata');

function verifyToken(req,res,next){
  let token=req.headers.token
  try{
    if(!token)throw 'Unauthorized Access'
    let payload=jwt.verify(token,"secret")
    if(!payload) throw 'Unauthorized Access'
    next()
  }catch(err){
    res.json({message:err})
  }
  }


router.get('/', async (req, res) => {
  try {
    const blogs = await blogSchema.find();
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch blogs' });
  }
});
router.post("/add",verifyToken, async (req, res) => {
  try {
    const newblog = new blogSchema(req.body); 
    await newblog.save();
    res.json(newblog);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add blog' });
  }
});

router.delete("/:id",verifyToken, async (req, res) => {
  try {
    const deletedBlog = await blogSchema.findByIdAndDelete(req.params.id);
    if (!deletedBlog) {
      return res.status(404).json({ error: "Blog not found" });
    }
    res.json({ message: "Blog deleted successfully", deletedBlog });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete blog" });
  }
});

router.put("/:id",verifyToken, async (req, res) => {
  try {
    const UpdatedBlog = await blogSchema.findByIdAndUpdate(req.params.id,req.body,{ new: true, runValidators: true }
);
    if (!UpdatedBlog) {
      return res.status(404).json({ error: "Blog not found" });
    }
    res.json({ message: "Updated sucussfully successfully", UpdatedBlog });
  } catch (err) {
    res.status(500).json({ error: "Failed to update blog" });
  }
});



module.exports = router;