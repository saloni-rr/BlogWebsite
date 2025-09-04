import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CreatePost from "./pages/CreatePost";
import AllPosts from "./pages/AllPosts";
import UpdatePost from "./pages/UpdatePost";


function App() {
  return (
    <Router>
      <Header />
      <main className="min-h-screen p-4">
        <Routes>
          {/* <Route path="/" element={<h2>Home Page</h2>} /> */}
          <Route path="/posts" element={<AllPosts />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/update/:id" element={<UpdatePost />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
