import React from "react";
import "../index.css";

import about1 from "../assets/About.webp";
import about2 from "../assets/About2.webp";
import about3 from "../assets/About3.webp";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import bannerImg from "../assets/bannerss.jpg";

import team1 from "../assets/team-1.webp";
import team2 from "../assets/team-2.webp";
import team3 from "../assets/team-3.webp";

import brand2 from "../assets/brand-2.png";
import brand3 from "../assets/brand-3.png";
import brand4 from "../assets/brand-4.png";
import brand5 from "../assets/brand-5.png";
import brand6 from "../assets/brand-6.png";

function About() {
  return (
    <>
      {/* Banner Section */}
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
            <span className="text-orange-400">About</span> Us
          </h1>
        </div>
      </div>

      {/* About Section */}
      <div className="py-12 px-[8%] lg:px-[12%] space-y-16">
        {/* Story */}
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full lg:w-1/2 group overflow-hidden rounded-xl shadow-lg">
            <img
              src={about1}
              alt="about1"
              className="w-full transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          <div className="w-full lg:w-1/2">
            <h4 className="font-bold capitalize text-3xl md:text-4xl font-bricolage mb-4 text-gray-900">
              The story of Sneakify
            </h4>
            <span className="block mb-4 capitalize text-lg md:text-xl font-semibold text-gray-700">
              We like to think of our wares as full sensory experiences!
            </span>
            <p className="text-gray-600 leading-relaxed mb-6 text-base lg:text-lg">
              It is a long established fact that a reader will be distracted by
              the readable content of a page when looking at its layout.
            </p>
            <button className="py-3 px-6 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-pink-500 hover:to-orange-500 text-white text-lg font-semibold rounded-full shadow-lg transition-transform transform hover:scale-105">
              Discover Now
            </button>
          </div>
        </div>

        {/* Materials */}
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
          <div className="w-full lg:w-1/2 group overflow-hidden rounded-xl shadow-lg">
            <img
              src={about2}
              alt="about2"
              className="transition-transform duration-500 group-hover:scale-110 w-full"
            />
          </div>
          <div className="w-full lg:w-1/2">
            <h4 className="font-bold capitalize text-3xl md:text-4xl font-bricolage mb-4 text-gray-900">
              We use 100% high quality material
            </h4>
            <p className="text-gray-600 leading-relaxed text-base lg:text-lg">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum,
              odio. Quasi quis voluptate nemo aliquid mollitia eaque expedita,
              voluptates laboriosam nobis fugiat ipsam voluptatibus dicta
              reprehenderit inventore blanditiis modi. Amet.
            </p>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-10 px-5 lg:px-[12%] bg-white text-center">
        <h2 className="text-4xl font-bold mb-10 font-bricolage">Team Member</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {/* First Member */}
          <div className="w-full sm:w-64 md:w-72 lg:w-72 relative overflow-hidden group">
            <div className="relative">
              <img
                src={team1}
                alt="Kapil Belbase"
                className="w-full aspect-[4/5] object-cover rounded cursor-pointer"
              />
              {/* Social Icons */}
              <div className="absolute bottom-0 left-0 right-0 bg-white/90 flex justify-center gap-4 py-2 text-xl opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <a
                  href="#"
                  className="text-gray-800 hover:text-orange-500 transition-colors duration-300"
                >
                  <i className="fab fa-instagram"></i>
                </a>
                <a
                  href="#"
                  className="text-gray-800 hover:text-orange-500 transition-colors duration-300"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a
                  href="#"
                  className="text-gray-800 hover:text-orange-500 transition-colors duration-300"
                >
                  <i className="fab fa-twitter"></i>
                </a>
              </div>
            </div>
            <h3 className="mt-4 text-lg font-semibold">Kapil Belbase</h3>
            <p className="text-sm text-gray-500">- CEO, Company</p>
          </div>

          {/* Second Member */}
          <div className="w-full sm:w-64 md:w-72 lg:w-72 relative overflow-hidden group">
            <div className="relative">
              <img
                src={team2}
                alt="Constance K. Whang"
                className="w-full aspect-[4/5] object-cover rounded cursor-pointer"
              />
              {/* Social Icons */}
              <div className="absolute bottom-0 left-0 right-0 bg-white/90 flex justify-center gap-4 py-2 text-xl opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <a
                  href="#"
                  className="text-gray-800 hover:text-orange-500 transition-colors duration-300"
                >
                  <i className="fab fa-instagram"></i>
                </a>
                <a
                  href="#"
                  className="text-gray-800 hover:text-orange-500 transition-colors duration-300"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a
                  href="#"
                  className="text-gray-800 hover:text-orange-500 transition-colors duration-300"
                >
                  <i className="fab fa-twitter"></i>
                </a>
              </div>
            </div>
            <h3 className="mt-4 text-lg font-semibold">Constance K. Whang</h3>
            <p className="text-sm text-gray-500">- Jr. Project Manager</p>
          </div>

          {/* Third Member */}
          <div className="w-full sm:w-64 md:w-72 lg:w-72 relative overflow-hidden group">
            <div className="relative">
              <img
                src={team3}
                alt="Alfredo S. Rochna"
                className="w-full aspect-[4/5] object-cover rounded cursor-pointer"
              />
              {/* Social Icons */}
              <div className="absolute bottom-0 left-0 right-0 bg-white/90 flex justify-center gap-4 py-2 text-xl opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <a
                  href="#"
                  className="text-gray-800 hover:text-orange-500 transition-colors duration-300"
                >
                  <i className="fab fa-instagram"></i>
                </a>
                <a
                  href="#"
                  className="text-gray-800 hover:text-orange-500 transition-colors duration-300"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a
                  href="#"
                  className="text-gray-800 hover:text-orange-500 transition-colors duration-300"
                >
                  <i className="fab fa-twitter"></i>
                </a>
              </div>
            </div>
            <h3 className="mt-4 text-lg font-semibold">Alfredo S. Rochna</h3>
            <p className="text-sm text-gray-500">- Sr. Project Manager</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;
