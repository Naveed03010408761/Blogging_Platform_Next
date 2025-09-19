import Link from "next/link";
export default function Sidebar() {
  return (
    <aside className="h-screen w-64 fixed top-0 left-0 bg-black shadow-md border-r p-6">
      <h2 className="text-2xl font-bold text-sky-600 mb-8">NK_Blog</h2>
      <nav className="mt-3">
        <h3 className="text-gray-500 uppercase text-sm font-semibold mb-2">
          Categories
        </h3>
        <ul className="space-y-2">
          <li>
            <Link
              className=" text-white text-sm hover:text-sky-600"
              href={"/category/tech"}
            >
              Tech
            </Link>
          </li>
          <li>
            <Link
              className=" text-white text-sm hover:text-sky-600"
              href={"/category/travel"}
            >
              Travel
            </Link>
          </li>
          <li>
            <Link
              className=" text-white text-sm hover:text-sky-600"
              href={"/category/education"}
            >
              Education
            </Link>
          </li>
        </ul>
      </nav>

      <nav className="mt-5">
        <h3 className="text-gray-500 uppercase text-sm font-semibold mb-2">
          My Stuff
        </h3>
        <ul className="spacy-y-2">
          <li>
            <Link
              className="text-white text-sm hover:text-sky-600"
              href={"/create"}
            >
              Create Post
            </Link>
          </li>
          <li>
            <Link
              className="text-white text-sm hover:text-sky-600"
              href={"/myposts"}
            >
              My Posts
            </Link>
          </li>
          <li>
            <Link
              className="text-white text-sm hover:text-sky-600"
              href={"/saved"}
            >
              Saved Posts
            </Link>
          </li>
        </ul>
      </nav>

      <nav className="mt-5">
        <h3 className="text-gray-500 uppercase text-sm font-semibold mb-2">Filters</h3>
        <ul>
          <li><Link className="text-white text-sm hover:text-sky-600" href={"/latest"}>Latest</Link></li>
          <li><Link className="text-white text-sm hover:text-sky-600" href={"/popular"}>Popular</Link></li>
          <li><Link className="text-white text-sm hover:text-sky-600" href={"/trending"}>Trending</Link></li>
        </ul>

      </nav>
    </aside>
  );
}
