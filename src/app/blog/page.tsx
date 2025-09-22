import Link from "next/link";
import LikeButton from "../components/LikeButton";

export default function Blog() {
  const blogs = [
    { id: 1, title: "Frontend", description: "I like Frontend.", author: "NK" },
    { id: 2, title: "Backend", description: "I like Backend.", author: "NK" },
    { id: 3, title: "Mern", description: "I like Mern.", author: "NK" }
  ];

  return (
    <div className="mt-20 p-6">
      <h1 className="text-3xl font-bold mb-6 text-sky-700">All Blog Posts</h1>
      {blogs.map((blog) => (
        <div
          key={blog.id}
          className="bg-white shadow-md p-6 rounded-lg mb-4 hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold">
            <Link href={`/blog/${blog.id}`} className="hover:text-sky-600">
              {blog.title}
            </Link>
          </h2>
          <p className="text-gray-600 mt-2">{blog.description}</p>
          <p className="text-sm text-gray-500 mt-1">By {blog.author}</p>
                <LikeButton/>
        </div>
      ))}
    </div>
  );
}
