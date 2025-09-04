import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function AllPosts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/posts")
      .then(res => setPosts(res.data))
      .catch(err => console.error(err));
  }, []);

    const handleDelete = async (id) => {
    console.log("Deleting post:", id);
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      await axios.delete(`http://localhost:5000/posts/${id}`);
      setPosts(posts.filter(post => post.id !== id));
      alert("Post deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete post");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">All Blog Posts</h2>
      {posts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        <div className="space-y-4">
          {posts.map(post => (
            <div key={post.id} className="p-4 border rounded bg-white shadow">
              <h3 className="text-xl font-semibold">{post.title}</h3>
              <p className="text-gray-700">{post.content}</p>
              <p className="text-sm text-gray-500 mt-2">Author: {post.author}</p>
              <button
                onClick={() => handleDelete(post.id)}
                className="mt-2 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
               >
                Delete
              </button>
              <Link
                to={`/update/${post.id}`}
                className="ml-2 bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                >
                Edit
                </Link> 
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AllPosts;
