import React from "react";
import blogs from "../Blog.json";
import bannerImg from "../assets/bannerss.jpg";
import { Link } from "react-router-dom";

function Blog() {
  return (
    <>
      {/* Banner */}
      <div
        className="banner-section relative flex justify-center items-center h-[28rem] bg-cover bg-center"
        style={{ backgroundImage: `url(${bannerImg})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="banner-section-content text-center z-10 animate-fadeIn">
          <h6 className="uppercase text-white text-lg tracking-widest">
            Sneakify
          </h6>
          <h1 className="text-4xl md:text-6xl font-extrabold font-bricolage text-white mt-3 tracking-tight">
            <span className="text-orange-400">Our</span> Blog
          </h1>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="shop-container px-[8%] lg:px-[12%] py-[50px]">
        <div className="mt-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <div key={blog.id} className="blog-item text-center relative">
                {/* Blog Image + Title Badge */}
                <div className="blog-image w-full relative overflow-hidden rounded-lg">
                  <img
                    src={blog.image}
                    alt="blog-image"
                    className="w-full h-full rounded-lg"
                  />
                  <div className="blog-title absolute top-3 left-3">
                    <span className="title font-bricolage">{blog.title}</span>
                  </div>
                </div>

                {/* Blog Content */}
                <div className="blog-content shadow-md rounded-b px-4 py-5 bg-white text-left">
                  <h3 className="font-bricolage text-2xl mb-3">{blog.pere}</h3>
                  <div className="flex justify-between items-center">
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>
                        <span className="font-medium">{blog.author}</span>
                      </li>
                      <li>{blog.date}</li>
                    </ul>
                    <Link
                      to={`/blog/${blog.id}`}
                      className="text-[#ff823a] font-medium hover:underline flex items-center gap-2"
                    >
                      Read More <i className="bi bi-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Blog;
