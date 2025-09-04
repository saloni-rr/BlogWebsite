const express = require("express");
const cors = require("cors");
const app = express();
const db = require("./db"); // database connection

app.use(express.json()); // JSON body parse karne ke liye
app.use(cors()); // CORS allow karne ke liye

// Create Blog Post
app.post("/posts", (req, res) => {
  const { title, content, author } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required!" });
  }

  const sql = "INSERT INTO posts (title, content, author) VALUES (?, ?, ?)";
  db.query(sql, [title, content, author], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error!" });
    }
    res.status(201).json({ message: "Post created successfully!", postId: result.insertId });
  });
});
// Get All Posts
app.get("/posts", (req, res) => {
  const sql = "SELECT * FROM posts ORDER BY id DESC";
  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error!" });
    }
    res.status(200).json(results);
  });
});
//update post by id
app.put("/posts/:id",(req,res)=> {
    const postId=req.params.id;
    const { title, content, author } = req.body;

    if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required!" });
    }
      const sql = "UPDATE posts SET title = ?, content = ?, author = ? WHERE id = ?";
      db.query(sql, [title, content, author, postId], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error!" });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Post not found!" });
    }
    res.status(200).json({ message: "Post updated successfully!" });
  });
});
//delete post 
app.delete("/posts/:id",(req,res)=>{
   const postId = req.params.id;

  const sql = "DELETE FROM posts WHERE id = ?";
  db.query(sql, [postId], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error!" });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Post not found!" });
    }
    res.status(200).json({ message: "Post deleted successfully!" });
  });
});

// Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on :${PORT}`);
});
