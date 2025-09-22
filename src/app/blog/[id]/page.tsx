export default function BlogDetail({ params }) {
  // Dummy data (same as in blog list)
  const blogs = [
    { id: 1, title: "Frontend", description: "I like Frontend.", author: "NK" },
    { id: 2, title: "Backend", description: "I like Backend.", author: "NK" },
    { id: 3, title: "Mern", description: "I like Mern.", author: "NK" }
  ];

  // Get blog by id from params
  const blog = blogs.find((b) => b.id === parseInt(params.id));

  // If blog not found
  if (!blog) {
    return (
      <div className="ml-64 mt-20 p-6">
        <h1 className="text-2xl font-bold text-red-600">Blog not found</h1>
      </div>
    );
  }

  return (
    <div className="ml-64 mt-20 p-6">
      <h1 className="text-3xl font-bold text-sky-700">{blog.title}</h1>
      <p className="mt-4 text-gray-700">{blog.description}</p>
      <p className="mt-2 text-sm text-gray-500">By {blog.author}</p>
    </div>
  );
}
