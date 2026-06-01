import React, { useState } from "react";
import { useParams } from "react-router-dom";
import blogPosts from "../../src/data/blogPosts.json";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  src: string;
  author: string;
  date: string;
  category: string;
}

const BlogPageDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const post = (blogPosts as BlogPost[]).find((p) => p.id === Number(id));

  // Form states
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; role?: string }>({});

  // Validation function
  const validateForm = () => {
    let newErrors: { name?: string; phone?: string; role?: string } = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    } else if (name.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }

    if (!role) {
      newErrors.role = "Please select an option";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Here you can handle API call
      console.log({ name, phone, role });
      alert("Form submitted successfully!");
      setName("");
      setPhone("");
      setRole("");
      setErrors({});
    }
  };

  if (!post) {
    return (
      <div className="bg-[#f5f5dc] min-h-screen flex items-center justify-center">
        <p className="text-xl text-red-600">Blog post not found.</p>
      </div>
    );
  }

  return (
    <div className="bg-[#f5f5dc] min-h-screen py-15">
      <div className="container mx-auto px-4 lg:px-12 flex flex-col lg:flex-row gap-12">
        {/* Left Content */}
        <div className="lg:w-2/3">
          {/* Tags */}
          <div className="flex gap-2 mb-4">
            <span className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full font-medium">
              {post.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl font-extrabold text-leher-dark leading-snug">
            {post.title}
          </h1>
          <p className="text-slate-600 mt-2">{post.date} • {post.author}</p>

          {/* Blog Image */}
          <div className="mt-8 flex justify-center">
            <img
              src={post.src}
              alt={post.title}
              className="w-full max-w-3xl h-auto rounded-2xl shadow-lg object-cover transform transition duration-500 hover:scale-105"
            />
          </div>

          {/* Blog Content */}
          <article className="mt-10 text-lg text-slate-700 leading-relaxed space-y-6">
            <p>{post.excerpt}</p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed at nunc
              a sapien maximus cursus. Aliquam erat volutpat. Curabitur euismod
              erat in magna convallis, in vestibulum turpis fermentum.
            </p>
            <p>
              This is placeholder text — tum yahan apna full blog content add
              kar sakte ho, jaise database se aata hai.
            </p>
          </article>
        </div>

        {/* Right Sidebar */}
        <aside className="lg:w-1/3 space-y-8">
          {/* Table of Contents */}
          <div className="bg-white rounded-xl shadow-md p-6 sticky top-6">
            <h3 className="font-bold text-leher-dark text-lg mb-4">
              Table of Contents
            </h3>
            <ul className="space-y-2 text-slate-700 text-sm">
              <li>1. Introduction</li>
              <li>2. Details</li>
              <li>3. Benefits</li>
              <li>4. Conclusion</li>
            </ul>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-bold text-leher-dark mb-2">
              Let’s Grow Together!
            </h3>
            <p className="text-slate-600 mb-4 text-sm">
              Interested in drone spraying solutions? Connect with us today.
            </p>

            <form className="space-y-4" onSubmit={handleSubmit}>
              {/* Name */}
              <div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter Name"
                  className="w-full border border-slate-300 rounded-md p-3 text-sm"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              {/* Phone */}
              <div>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter Phone Number"
                  className="w-full border border-slate-300 rounded-md p-3 text-sm"
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>

              {/* Role */}
              <div>
                <p className="text-sm font-medium mb-2">I'm a</p>
                <div className="flex flex-wrap gap-4 text-sm">
                  {["Farmer", "Drone Partner", "Business", "Other"].map((option) => (
                    <label key={option} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="role"
                        value={option}
                        checked={role === option}
                        onChange={(e) => setRole(e.target.value)}
                      />
                      {option}
                    </label>
                  ))}
                </div>
                {errors.role && <p className="text-red-500 text-xs mt-1">{errors.role}</p>}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-leher-green text-white py-3 rounded-md font-semibold hover:bg-green-700 transition"
              >
                Submit
              </button>
            </form>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default BlogPageDetail;
