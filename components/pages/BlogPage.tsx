import React, { useState } from "react";
import { Link } from "react-router-dom";
import blogPosts from "../../src/data/blogPosts.json"; // ✅ apna sahi path check karna

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  src: string;
  author: string;
  date: string;
  category: string;
}

const BlogPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");

  // ✅ Filter logic
  const filteredPosts = (blogPosts as BlogPost[]).filter(
    (post) =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-[#f5f5dc]">
      {/* Hero Section */}
      <section className="py-40 sm:py-46 relative">
        <div className="absolute inset-0">
          <img
            src="https://framerusercontent.com/images/Rqw88rpRiKlX8A6Q3CFFNFtcFuA.jpg?scale-down-to=1024"
            alt="Drone over a farm"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" /> {/* overlay */}
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white">
            Leher Agritech Blog
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-white">
            Insights, stories, and updates from the forefront of agricultural
            technology.
          </p>
        </div>
      </section>

      {/* ✅ Search Bar */}
      <div className="mt-14 flex justify-center">
        <div className="relative w-full max-w-lg">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="🔍 Search by title, author, or category..."
            className="w-full rounded-2xl border border-slate-300 bg-white py-3 px-5 pr-12 text-slate-800 shadow-sm focus:ring-2 focus:ring-leher-green focus:border-leher-green transition"
          />
          {/* ❌ Clear Button */}
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-red-500"
            >
              ✖
            </button>
          )}
        </div>
      </div>

      {/* ✅ Info text */}
      <div className="text-center mt-4 text-slate-600 text-sm">
        Showing {filteredPosts.length} of {(blogPosts as BlogPost[]).length} blog posts
      </div>

      {/* Blog Cards */}
      <section className="py-20 md:py-26">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPosts.length > 0 ? (
            <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post) => (
                <BlogPostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <p className="text-center text-slate-500 text-lg">
              ❌ No posts found. Try another search.
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

/* ---------------- BLOG CARD ---------------- */
const BlogPostCard: React.FC<{ post: BlogPost }> = ({ post }) => {
  return (
    <article className="group flex flex-col rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <Link to={`/blog/${post.id}`} className="block">
        <div className="flex-shrink-0 bg-slate-100">
          <img
            className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-300"
            src={post.src}
            alt={post.title}
          />
        </div>
      </Link>
      <div className="flex-1 bg-white p-6 flex flex-col justify-between">
        <div className="flex-1">
          <p className="text-sm font-semibold text-leher-green uppercase tracking-wider">
            {post.category}
          </p>
          <Link to={`/blog/${post.id}`} className="block mt-2">
            <p className="text-xl font-semibold text-slate-900 group-hover:text-leher-green transition-colors">
              {post.title}
            </p>
            <p className="mt-3 text-base text-slate-600">{post.excerpt}</p>
          </Link>
        </div>
        <div className="mt-6 flex items-center">
          <div className="flex-shrink-0">
            <span className="sr-only">{post.author}</span>
            <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">
              {post.author.charAt(0)}
            </div>
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-slate-900">{post.author}</p>
            <div className="flex space-x-1 text-sm text-slate-500">
              <time dateTime={post.date}>{post.date}</time>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogPage;



