const db = require("./db");
const posts = require("./samplePosts.json");

posts.forEach((post) => {
  const sql = "INSERT INTO posts (title, content, author) VALUES (?, ?, ?)";
  db.query(sql, [post.title, post.content, post.author], (err, result) => {
    if (err) {
      console.error("Error inserting post:", err);
    } else {
      console.log(`Inserted post: ${post.title} (ID: ${result.insertId})`);
    }
  });
});
