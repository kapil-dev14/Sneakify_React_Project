import React from "react";
import "../index.css";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link, useNavigate } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import products from "../Products.json";
import serviceImg1 from "../assets/service-icon-1.svg";
import serviceImg2 from "../assets/service-icon-2.svg";
import serviceImg3 from "../assets/service-icon-3.svg";
import serviceImg4 from "../assets/service-icon-4.svg";

import brand1 from "../assets/brand-1.png";
import brand2 from "../assets/brand-2.png";
import brand3 from "../assets/brand-3.png";
import brand4 from "../assets/brand-4.png";
import brand5 from "../assets/brand-5.png";
import brand6 from "../assets/brand-6.png";

import shoesbanner from "../assets/Shoes-banner.jpg";

import discover1 from "../assets/shoes-banner-image-01.png";
import discover2 from "../assets/shoes-banner-image-02.png";

import socialImage1 from "../assets/social-image-1.png";
import socialImage2 from "../assets/social-image-2.png";
import socialImage3 from "../assets/social-image-3.png";
import socialImage4 from "../assets/social-image-4.png";
import socialImage5 from "../assets/social-image-5.png";

function Index() {
  const [filteredProducts, setFilteredProducts] = useState("all");
  const navigate = useNavigate();
  const addTowishlist = (products) => {
    const existing = JSON.parse(localStorage.getItem("wishlist")) || [];
    console.log(existing);
    if (!existing.some((p) => p.id === products.id)) {
      const updated = [...existing, products];
      localStorage.setItem("wishlist", JSON.stringify(updated));
      window.dispatchEvent(new Event("wishlistUpdated"));
      toast.success(`${products.Productname} added to your wishlist`);
    } else {
      toast.info(`${products.Productname} is already in your wishlist`);
    }
  };
  const addToCart = (products) => {
    const existing = JSON.parse(localStorage.getItem("cart")) || [];
    if (!existing.some((p) => p.id === products.id)) {
      const updated = [...existing, products];
      localStorage.setItem("cart", JSON.stringify(updated));
      window.dispatchEvent(new Event("cartUpdated"));
      toast.success(`${products.Productname} added to your cart`);
    } else {
      toast.info(`${products.Productname} is already in your cart`);
    }
  };

  const images = [
    socialImage1,
    socialImage2,
    socialImage3,
    socialImage4,
    socialImage5,
    socialImage1,
  ];
  return (
    <>
      {/* hero section*/}

      {/* Hero Section */}
      <div className="hero relative overflow-hidden">
        <Swiper
          slidesPerView={1}
          spaceBetween={0}
          modules={[EffectFade, Autoplay]}
          effect="fade"
          loop={true}
          autoplay={{ delay: 3000 }}
        >
          <SwiperSlide>
            <div className="hero-wrap hero-wrap2 px-[8%] lg:px-[12%] relative overflow-hidden">
              {/* Floating shoes */}
              <img
                src={discover1}
                className="absolute top-5 left-10 w-24 opacity-30 animate-bounce-slow"
                alt="floating-shoe"
              />
              <img
                src={discover2}
                className="absolute bottom-10 right-10 w-28 opacity-20 animate-bounce-slow"
                alt="floating-shoe"
              />

              {/* Hero content */}
              <div className="hero-content relative z-10">
                <h5 className="text-gray-500 tracking-widest">
                  - NEW COLLECTION -
                </h5>
                <h1 className="text-4xl lg:text-6xl font-bold mt-2">
                  Walk Bold, Shop <br /> Smart{" "}
                  <span className="text-[#ff823a] bg-yellow-100 px-2 rounded-lg">
                    At The Best Price!
                  </span>
                </h1>
                <p className="my-3 text-gray-700">
                  Shoes aren’t just footwear—they’re your statement. Discover
                  designs that reflect your style, comfort, and personality, all
                  without breaking the bank.
                </p>
                <a
                  href="#"
                  className="btn hero-btn px-6 py-3 rounded-lg bg-[#ff823a] text-white font-semibold hover:scale-105 hover:shadow-lg transition"
                >
                  Shop Now
                </a>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
      {/* Products */}
      <div className="products-container px-[8%] lg:px-[12%] py-[50px] my-12 ">
        <div className="relative">
          <div className="row">
            <div className="section-title mb-12 product-title text-center">
              <h2 className="font-semibold text-3xl ">Our Latest Products</h2>
              <p className="text-gray-500">Get The Trending Shoes</p>
            </div>
          </div>
          <Swiper
            slidesPerView={4}
            spaceBetween={20}
            modules={[Navigation]}
            navigation={{
              nextEl: ".product-swiper-next",
              prevEl: ".product-swiper-prev",
            }}
            breakpoints={{
              1399: { slidesPerView: 4 },
              1199: { slidesPerView: 3 },
              991: { slidesPerView: 2 },
              767: { slidesPerView: 1.5 },
              0: { slidesPerView: 1 },
            }}
            className="mt-4 swiper relative"
          >
            {products
              .filter((product) => product.id >= 5 && product.id <= 10)
              .map((product) => (
                <SwiperSlide key={product.id}>
                  <div className="product-item text-center relative">
                    <div className="product-image w-full relative overflow-hidden">
                      <img
                        src={product.images}
                        alt="product"
                        className="w-full h-auto"
                      />
                      <img
                        src={product.secondImage}
                        alt="product"
                        className="w-full h-auto"
                      />
                      <div className="product-icons gap-3 flex justify-center  absolute transition duration-300">
                        <div
                          className="product-icon cursor-pointer "
                          title="Add to Wishlist"
                          onClick={() => addTowishlist(product)}
                        >
                          <i className="bi bi-heart text-lg"></i>
                        </div>
                        <div
                          className="product-icon cursor-pointer "
                          title="Add to Cart"
                          onClick={() => addToCart(product)}
                        >
                          <i className="bi bi-cart3 text-lg"></i>
                        </div>
                      </div>
                      {product.tag && (
                        <span
                          className={`badge text-white absolute top-2 left-2 text-xs px-2 py-1 rounded ${
                            product.tag === "New"
                              ? "bg-red-600"
                              : "bg-green-600"
                          }`}
                        >
                          {product.tag}
                        </span>
                      )}
                    </div>
                    <Link
                      to={`/product/${product.id}`}
                      className="no-underline text-black"
                    >
                      <div className="product-content pt-2">
                        <span className="price no-underline">
                          {product.price}
                        </span>
                        <h3 className="title">{product.Productname}</h3>
                      </div>
                    </Link>
                  </div>
                </SwiperSlide>
              ))}
          </Swiper>
        </div>
      </div>
      {/* Services */}
      <div className="px-[8%] lg:px-[12%] pb-[50px] py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div>
            <img
              src={serviceImg1}
              alt="Free Shipping"
              className="w-[100px] mx-auto"
            />
            <h4 className="mb-2 text-2xl font-bricolage font-semibold">
              Free Shipping
            </h4>
            <p className="text-gray-600 text-sm font-medium">
              Free Shipping for orders over $130
            </p>
          </div>

          <div>
            <img
              src={serviceImg2}
              alt="Free Shipping"
              className="w-[100px] mx-auto"
            />
            <h4 className="mb-2 text-2xl font-bricolage font-semibold">
              Returns
            </h4>
            <p className="text-gray-600 text-sm font-medium">
              Within 30 days for an exchange.
            </p>
          </div>

          <div>
            <img
              src={serviceImg3}
              alt="Free Shipping"
              className="w-[100px] mx-auto"
            />
            <h4 className="mb-2 text-2xl font-bricolage font-semibold">
              Online Support
            </h4>
            <p className="text-gray-600 text-sm font-medium">
              24 hours a day, 7 days a week.
            </p>
          </div>

          <div>
            <img
              src={serviceImg4}
              alt="Free Shipping"
              className="w-[100px] mx-auto"
            />
            <h4 className="mb-2 text-2xl font-bricolage font-semibold">
              Flexible Payment
            </h4>
            <p className="text-gray-600 text-sm font-medium">
              Pay with Multiple Credit Cards.
            </p>
          </div>
        </div>
      </div>

      {/* seen in */}
      <div className="text-center px-[8%] lg:px-[12%] seen-in">
        <div>
          <h1 className="mb-5 font-semibold text-2xl">As seen in</h1>
          <Swiper
            spaceBetween={10}
            slidesPerView={6}
            modules={[Autoplay]}
            loop={true}
            autoplay={{ delay: 2000 }}
            breakpoints={{
              1399: { slidesPerView: 6 },
              1199: { slidesPerView: 5 },
              991: { slidesPerView: 4 },
              575: { slidesPerView: 2 },
              0: { slidesPerView: 2 },
            }}
          >
            <SwiperSlide>
              <img
                src={brand2}
                className="w-[200px] h-[80px] object-cover border rounded border-black p-3"
                alt=""
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src={brand3}
                className="w-[200px] h-[80px] object-cover border rounded border-black p-3"
                alt=""
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src={brand4}
                className="w-[200px] h-[80px] object-cover border rounded border-black p-3"
                alt=""
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src={brand5}
                className="w-[200px] h-[80px] object-cover border rounded border-black p-3"
                alt=""
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src={brand6}
                className="w-[200px] h-[80px] object-cover border rounded border-black p-3"
                alt=""
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src={brand2}
                className="w-[200px] h-[80px] object-cover border rounded border-black p-3"
                alt=""
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src={brand3}
                className="w-[200px] h-[80px] object-cover border rounded border-black p-3"
                alt=""
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src={brand5}
                className="w-[200px] h-[80px] object-cover border rounded border-black p-3"
                alt=""
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src={brand6}
                className="w-[200px] h-[80px] object-cover border rounded border-black p-3"
                alt=""
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src={brand4}
                className="w-[200px] h-[80px] object-cover border rounded border-black p-3"
                alt=""
              />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>

      {/* favourite beauty */}
      <div className="favorite-beauty px-[8%] lg:px-[12%] py-[50px] my-5">
        <div>
          <div className="grid grid-cols-1 mb-5">
            <div className="section-title mb-5 favorite-beauty-title w-full text-center">
              <h2 className="font-semibold text-3xl ">
                Customer favorite beauty essentials
              </h2>
              <p className="text-gray-500">
                Made using clean, non-toxic ingredients, our products are
                designed for everyone.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="w-full lg:col-span-4">
              <div className="favorite-beauty-banner mb-5 lg:mb-0 relative rounded">
                <img
                  src={shoesbanner}
                  alt="female-banneer"
                  className="w-full h-auto"
                />
                <div className="favorite-beauty-banner-title absolute z-10">
                  <h3 className="text-3xl font-bricolage"> Empower Yourself</h3>
                  <p className="text-md">Get the Skin you want to feel</p>
                  <button className="btn mt-2 px-3 py-2 rounded btn-default">
                    Explore More
                  </button>
                </div>
              </div>
            </div>

            <div className="w-full lg:col-span-7">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {products
                  .filter((product) => product.id >= 10 && product.id <= 15)
                  .map((product) => (
                    <div className="w-full mb-0" key={product.id}>
                      <div className="product-item text-center relative">
                        <div className="product-image w-full relative overflow-hidden">
                          <img
                            src={product.images}
                            alt="product"
                            className="w-full h-auto"
                          />
                          <img
                            src={product.secondImage}
                            alt="product"
                            className="w-full h-auto"
                          />
                          <div className="product-icons gap-3 flex justify-center  absolute transition duration-300">
                            <div
                              className="product-icon cursor-pointer "
                              title="Add to Wishlist"
                              onClick={() => addTowishlist(product)}
                            >
                              <i className="bi bi-heart text-lg"></i>
                            </div>
                            <div
                              className="product-icon cursor-pointer "
                              title="Add to Cart"
                              onClick={() => addToCart(product)}
                            >
                              <i className="bi bi-cart3 text-lg"></i>
                            </div>
                          </div>
                          {product.tag && (
                            <span
                              className={`badge text-white absolute top-2 left-2 text-xs px-2 py-1 rounded ${
                                product.tag === "New"
                                  ? "bg-red-600"
                                  : "bg-green-600"
                              }`}
                            >
                              {product.tag}
                            </span>
                          )}
                        </div>
                        <Link
                          to={`/product/${product.id}`}
                          className="no-underline text-black"
                        >
                          <div className="product-content pt-2">
                            <span className="price no-underline">
                              {product.price}
                            </span>
                            <h3 className="title">{product.Productname}</h3>
                          </div>
                        </Link>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* discover */}
      <div className="discover px-[8%] lg:px-[12%] py-10">
        <div className="mb-10 text-center">
          <span className="text-lg capitalize font-semibold text-[#ff823a]">
            About us
          </span>
          <h2 className="capitalize text-sm lg:text-xl text-[#777777] tracking-widest font-bricolage max-w-7xl mx-auto lg:text-5xl">
            Welcome to Sneakify - Your Ultimate Sneaker Destination
          </h2>
          <p className="capitalize text-sm lg:text-xl text-[#777777] tracking-widest font-bricolage max-w-7xl mx-auto">
            Discover the latest trends, timeless classics, and exclusive
            releases from top brands all in one place. At Sneakify, we are
            passionate about sneakers and committed to providing you with an
            unparalleled shopping experience. Whether you're a seasoned
            sneakerhead or just starting your collection, Sneakify is your go-to
            source for all things sneakers.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <img src={discover1} className="w-full" alt="" />
          <img src={discover2} className="w-full" alt="" />
        </div>
      </div>
      {/* social-image */}
      <div className="social-image-container px-5pt-[50px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 cursor-pointer gap-4">
          {images.map((img, index) => (
            <div
              key={index}
              className="relative overflow-hidden group rounded-lg"
            >
              <img src={img} alt="" className="w-full object-cover" />
              <i className="bi bi-instagram absolute inset-0 flex items-center justify-center text-white text-5xl opacity-[0] group-hover:opacity-[1] bg-black/50 transition duration-300"></i>
            </div>
          ))}
        </div>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={1500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </>
  );
}

export default Index;
