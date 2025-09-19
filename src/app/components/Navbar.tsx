import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="flex space-x-6 fixed top-6 left-1/2 -translate-x-1/2 z-50 
      bg-white/20 backdrop-blur-lg px-8 py-3">
       <Link href={"/"}>
       <Image src={"/logo.png"} alt="Logo" width={40} height={40} className="rounded-full cursor-pointer"/>
       </Link>
      
      <ul className="flex space-x-6 text-lg text-gray-800">
        <li>
          <Link
            href="/"
            className="hover:text-sky-700 hover:underline transition-colors"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className="hover:text-sky-700 hover:underline transition-colors"
          >
            About
          </Link>
        </li>
        <li>
          <Link
            href="/posts"
            className="hover:text-sky-700 hover:underline transition-colors"
          >
            Posts
          </Link>
        </li>
      </ul>
      <button className="bg-sky-500 text-white font-semibold px-5 py-2 rounded-lg 
  shadow-md hover:bg-sky-600 hover:scale-105 hover:shadow-lg 
  active:scale-95 transition-all duration-200"
>
        Sign in
      </button>
    </nav>
  );
}
