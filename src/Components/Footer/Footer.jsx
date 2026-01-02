import React from "react";
import { Link } from "react-router-dom";

import payment1 from "../../assets/payment-1.png";
import payment2 from "../../assets/payment-2.png";
import payment3 from "../../assets/payment-3.png";
import payment4 from "../../assets/payment-4.svg";
import payment5 from "../../assets/payment-5.svg";
import payment6 from "../../assets/payment-6.svg";

function Footer() {
  return (
    <footer className="bg-[#f8f8f8] mt-10 py-10 text-[#333]">
      <div className="px-[8%] lg:px-[12%]">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Section */}
          <div className="lg:w-2/3 w-full">
            <div className="flex flex-col md:flex-row gap-8">
              {/* About */}
              <div className="md:w-1/3">
                <Link to="/" className="block mb-3">
                  <h2 className="text-3xl font-bold font-bricolage tracking-widest">
                    Snea{" "}
                    <span className="text-[#ff823a] font-bricolage">kify</span>
                  </h2>
                </Link>
                <p>
                  Discover the latest trends and enjoy seamless shopping with
                  our exclusive collections.
                </p>
              </div>

              {/* Useful Links */}
              <div className="md:w-1/3">
                <h3 className="text-2xl font-semibold mb-3">Useful Links</h3>
                <ul>
                  {["Home", "About", "Shop", "Blog", "Contact"].map(
                    (link, i) => (
                      <li key={i} className="mb-2">
                        <Link
                          to={`/${link.toLowerCase()}`}
                          className="text-[#333] hover:text-[#ff823a] transition-all duration-300 hover:ml-2 block font-[Poppins]"
                        >
                          {link}
                        </Link>
                      </li>
                    )
                  )}
                </ul>
              </div>

              {/* Categories */}
              <div className="md:w-1/3">
                <h3 className="text-2xl font-semibold mb-3">Categories</h3>
                <ul>
                  {[
                    "Baby Essentials",
                    "Classic Furnishings",
                    "Crystal Clarity Optics",
                  ].map((cat, i) => (
                    <li key={i} className="mb-2">
                      <a
                        href="#"
                        className="text-[#333] hover:text-[#ff823a] transition-all duration-300 hover:ml-2 block font-[Poppins]"
                      >
                        {cat}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:w-1/3 w-full">
            <h3 className="text-2xl font-semibold mb-3">Newsletter</h3>
            <p className="mb-3">
              Enter your email below to be the first to know about new
              collections and product launches.
            </p>
            <div className="flex">
              <input
                type="email"
                className="flex-grow px-4 py-3 border border-[#eeeee0] bg-white text-[#333] text-base focus:outline-none"
                placeholder="Enter your email"
              />
              <button className="ml-2 px-5 bg-black text-white hover:bg-gray-800 transition-all rounded">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-10 pt-5 border-t border-gray-200">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Left: Copyright & Social */}
            <div className="flex flex-col lg:flex-row items-center gap-3">
              <p className="text-center lg:text-left">
                &copy;2024 Sneakify. All Rights Reserved by{" "}
                <a href="#" className="underline font-bold text-[#ff823a]">
                  Kaps32
                </a>
              </p>
              <div className="flex gap-3 text-xl text-[#333]">
                <i className="hover:text-[#ff823a] transitionri-instagram-line cursor-pointer"></i>
                <i className="hover:text-[#ff823a] transition ri-twitter-line cursor-pointer"></i>
                <i className="hover:text-[#ff823a] transition ri-facebook-circle-fill cursor-pointer"></i>
              </div>
            </div>

            {/* Right: Payment Icons */}
            <div className="flex gap-2 justify-center">
              {[payment1, payment2, payment3, payment4, payment5, payment6].map(
                (src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`payment-${i + 1}`}
                    className="h-6 w-auto object-contain"
                  />
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
