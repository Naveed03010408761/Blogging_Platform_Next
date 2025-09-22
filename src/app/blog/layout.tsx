export default function BlogLayout({children}){
  return(
    <div className="flex">
      <aside className="w-1/4 bg-gray-100 p-4">
        <h2 className="font-bold mb-4">Categories</h2>
        <ul className="space-y-2">
          <li>Frontend</li>
          <li>Backend</li>
          <li>Mern</li>
        </ul>
      </aside>
      <main className="w-3/4 p-6">{children}</main>

    </div>
  )

}
