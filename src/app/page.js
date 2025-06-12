'use client';
import { useState } from 'react';
import Link from 'next/link';
import { dummyBlogs } from './blogsData';

export default function Home() {
  const [blogs, setBlogs] = useState(dummyBlogs);

  return (
    <main className="p-6 max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">📝 My Blog</h1>
        <Link href="/add">
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            ➕ Add Blog
          </button>
        </Link>
      </div>
      <div className="space-y-4">
        {blogs.map((blog) => (
          <div key={blog.id} className="p-4 border rounded shadow">
            <h2 className="text-xl font-semibold">{blog.title}</h2>
            <p className="text-gray-600 text-sm">{blog.date}</p>
            <p className="mt-2 text-gray-800">
              {blog.content.substring(0, 100)}...
            </p>
            <Link href={`/blog/${blog.id}`}>
              <button className="mt-2 text-blue-500 underline">Read More</button>
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
