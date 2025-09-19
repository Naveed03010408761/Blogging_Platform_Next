export default function HomePage() {
  return (
    <main className="p-6 mt-20"> 
      {/* ml-64 = space for sidebar, mt-20 = space for navbar */}

      {/* Hero Section */}
      <section className="text-center my-10">
        <h1 className="text-4xl font-bold text-sky-700">Welcome to NK_Blog</h1>
        <p className="mt-3 text-gray-600 text-lg">
          Share your thoughts, explore trending topics, and connect with readers worldwide.
        </p>
      </section>

      {/* Featured Categories */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
        <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-gray-800">Tech</h2>
          <p className="text-gray-600 mt-2">Latest news & insights in technology.</p>
        </div>
        <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-gray-800">Travel</h2>
          <p className="text-gray-600 mt-2">Stories and guides from around the world.</p>
        </div>
        <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-gray-800">Education</h2>
          <p className="text-gray-600 mt-2">Tips, tutorials, and learning resources.</p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-sky-600 text-white text-center py-10 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold">Start Writing Today</h2>
        <p className="mt-2">Create your own posts and share your voice with the world.</p>
        <button className="mt-4 px-6 py-2 bg-white text-sky-600 font-semibold rounded-lg hover:bg-gray-200 transition">
          Create Post
        </button>
      </section>
    </main>
  );
}
