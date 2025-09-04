// export default function Header() {
//   return (
//     <header className="fixed top-0 left-0 w-full bg-gray-900 text-white p-4 shadow-md z-50">
//       <div className="container mx-auto flex justify-between items-center">
//         <h1 className="text-xl font-bold">My Blog</h1>
//         <nav className="space-x-4">
//           <a href="/" className="hover:text-blue-400">Home</a>
//           <a href="/create" className="hover:text-blue-400">Create Post</a>
//           <a href="/posts" className="hover:text-blue-400">All Posts</a>
//         </nav>
//       </div>
//     </header>
//   );
// }
export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-gray-900 text-white p-4 shadow-md z-50">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">My Blog</h1>
        <nav className="space-x-4">
          <a href="/" className="hover:text-blue-400">Home</a>
          <a href="/create" className="hover:text-blue-400">Create Post</a>
          <a href="/posts" className="hover:text-blue-400">All Posts</a>
        </nav>
      </div>
    </header>
  );
}

