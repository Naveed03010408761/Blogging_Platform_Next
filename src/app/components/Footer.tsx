import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 w-full">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <nav>
          <h3 className="text-white font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-sky-500">Home</Link></li>
            <li><Link href="/about" className="hover:text-sky-500">About</Link></li>
            <li><Link href="/contact" className="hover:text-sky-500">Contact</Link></li>
          </ul>
        </nav>

        <nav>
          <h3 className="text-white font-semibold mb-3">Categories</h3>
          <ul className="space-y-2">
            <li><Link href="/category/tech" className="hover:text-sky-500">Tech</Link></li>
            <li><Link href="/category/travel" className="hover:text-sky-500">Travel</Link></li>
            <li><Link href="/category/education" className="hover:text-sky-500">Education</Link></li>
          </ul>
        </nav>

        <nav>
          <h3 className="text-white font-semibold mb-3">My Stuff</h3>
          <ul className="space-y-2">
            <li><Link href="/create" className="hover:text-sky-500">Create Post</Link></li>
            <li><Link href="/myposts" className="hover:text-sky-500">My Posts</Link></li>
            <li><Link href="/saved" className="hover:text-sky-500">Saved Posts</Link></li>
          </ul>
        </nav>
      </div>

      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm">
        © {new Date().getFullYear()} NK_Blog. All rights reserved.
      </div>
    </footer>
  );
}
