export default function AboutPage() {
  return (
    <main className="p-6 mt-20"> 
      {/* mt-20 = space for navbar, ml-64 = space for sidebar */}

      {/* Header */}
      <section className="text-center my-10">
        <h1 className="text-4xl font-bold text-sky-700">About NK_Blog</h1>
        <p className="mt-3 text-gray-600 text-lg">
          A place where ideas, stories, and knowledge come together.
        </p>
      </section>

      {/* Story */}
      <section className="my-12 max-w-3xl mx-auto text-gray-700 leading-relaxed">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Story</h2>
        <p className="mb-4">
          NK_Blog started with a simple vision: to give everyone a voice. 
          Whether you are passionate about technology, love exploring the world, 
          or want to share educational resources, this platform is designed for you.
        </p>
        <p>
          Over time, we aim to build a community where readers and writers 
          connect, inspire, and grow together.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
        <div className="bg-white shadow-md rounded-lg p-6">
          <h3 className="text-xl font-semibold text-sky-600 mb-3">Our Mission</h3>
          <p className="text-gray-600">
            To empower individuals to express themselves and connect 
            through meaningful content.
          </p>
        </div>
        <div className="bg-white shadow-md rounded-lg p-6">
          <h3 className="text-xl font-semibold text-sky-600 mb-3">Our Vision</h3>
          <p className="text-gray-600">
            To become one of the leading blogging communities where 
            voices from every corner of the world are heard.
          </p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-sky-600 text-white text-center py-10 rounded-lg shadow-md my-12">
        <h2 className="text-2xl font-bold">Join Our Journey</h2>
        <p className="mt-2">Start sharing your thoughts today and be part of something bigger.</p>
        <button className="mt-4 px-6 py-2 bg-white text-sky-600 font-semibold rounded-lg hover:bg-gray-200 transition">
          Get Started
        </button>
      </section>
    </main>
  );
}
