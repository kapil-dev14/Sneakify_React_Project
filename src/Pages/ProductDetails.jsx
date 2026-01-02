import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

import products from "../Products.json";
import bannerImg from "../assets/bannerss.jpg";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id == id);

  const [mainImage, setMainImage] = useState("");
  const [images, setImages] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  const colors = ["#000000", "#7b3f00", "#9bbec8"];

  useEffect(() => {
    if (product) {
      setMainImage(product.images);
      setImages([product.images, product.secondImage].filter(Boolean));
      setQuantity(1);
    }
  }, [product, id]);

  const addtocart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item.id == product.id);

    if (!existing) {
      cart.push({ ...product, quantity });
      localStorage.setItem("cart", JSON.stringify(cart));
      window.dispatchEvent(new Event("carUpdated"));
      toast.success(`${product.Productname} added to cart!`);
    } else {
      toast.info(`${product.Productname} is already in the cart.`);
    }
  };

  const addTowishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const existing = wishlist.find((item) => item.id == product.id);

    if (!existing) {
      wishlist.push(product);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      window.dispatchEvent(new Event("wishlistUpdated"));
      toast.success(`${product.Productname} added to wishlist!`);
    } else {
      toast.info(`${product.Productname} is already in the wishlist.`);
    }
  };

  return (
    <>
      <ToastContainer />

      {/* Banner Section */}
      <div
        className="banner-section relative flex justify-center items-center h-96 bg-cover bg-center"
        style={{ backgroundImage: `url(${bannerImg})` }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="banner-section-content text-center z-10">
          <h6 className="uppercase text-white text-lg tracking-wider">
            Sneakify
          </h6>
          <h1 className="text-4xl md:text-6xl font-semibold font-bricolage text-white mt-2">
            {product.Productname}
          </h1>
        </div>
      </div>

      {/* Product Details */}
      <div className="px-8 lg:px-12 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Images */}
        <div className="flex flex-col-reverse lg:flex-row gap-4">
          <div className="flex lg:flex-col gap-4 w-full lg:w-1/4">
            {images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`Thumb ${idx}`}
                onClick={() => setMainImage(img)}
                className={`w-full h-24 rounded-lg object-cover cursor-pointer border-2 ${
                  mainImage === img ? "border-orange-500" : "border-gray-200"
                }`}
              />
            ))}
          </div>

          <div className="w-full lg:w-3/4">
            <img
              src={mainImage}
              alt="Main"
              className="w-full h-96 object-contain rounded-lg"
            />
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h2 className="text-3xl font-bold mb-4">{product.Productname}</h2>
          <p className="text-2xl text-gray-700 font-semibold mb-4">
            {product.price}
          </p>

          <p className="mb-2 font-medium">Color:</p>
          <div className="flex gap-2 mb-4">
            {colors.map((color, idx) => (
              <div
                key={idx}
                className="w-6 h-6 rounded-full border border-gray-400"
                style={{ backgroundColor: color }}
              ></div>
            ))}
          </div>

          <p className="font-medium mb-1">Quantity</p>
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center bg-gray-100 px-4 py-2 rounded">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="text-lg"
              >
                -
              </button>
              <input
                type="text"
                readOnly
                value={quantity}
                className="w-12 text-center bg-transparent text-lg"
              />
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="text-lg"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={addtocart}
            className="w-full py-3 text-white text-lg bg-black hover:bg-orange-500 rounded mb-4 transition"
          >
            Add to Cart
          </button>

          <button
            onClick={addTowishlist}
            className="w-full py-3 text-white text-lg bg-black hover:bg-orange-500 rounded mb-4 transition"
          >
            Add to Wishlist
          </button>

          <p className="text-xl text-gray-500 mb-2">
            Vendor: <span className="text-black">PremiumShoes</span>
          </p>
          <p className="text-xl text-gray-500 mb-2">
            Category: <span className="text-black">Sneakers, Men's Shoes</span>
          </p>
          <p className="text-xl text-gray-500 mb-2">
            SKU: <span className="text-black">{product.id}</span>
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-8 lg:px-12 py-12">
        <div className="flex justify-center mb-6">
          <button
            onClick={() => setActiveTab("description")}
            className={`px-6 py-2 text-lg font-semibold capitalize border-b-2 transition-colors ${
              activeTab === "description"
                ? "border-black text-black"
                : "border-transparent text-gray-500"
            }`}
          >
            Description
          </button>
          <button
            onClick={() => setActiveTab("shipping")}
            className={`px-6 py-2 text-lg font-semibold capitalize border-b-2 transition-colors ${
              activeTab === "shipping"
                ? "border-black text-black"
                : "border-transparent text-gray-500"
            }`}
          >
            Shipping & Return
          </button>
        </div>

        {activeTab === "description" && (
          <div className="mt-10 text-gray-700 space-y-2">
            <p className="text-2xl font-bold mb-2 font-bricolage">
              For Casual, Sports, and Streetwear
            </p>
            <p>
              Our premium sneakers are crafted for comfort and durability,
              blending modern style with high-performance materials, whether
              you're walking the streets or running your day.
            </p>
            <h5 className="text-2xl font-bold mb-2 font-bricolage">
              Features & Benefits
            </h5>
            <ul className="space-y-1 list-disc list-inside">
              <li>Breathable and lightweight upper material</li>
              <li>Cushioned insole for superior comfort</li>
              <li>Durable rubber outsole for traction</li>
              <li>Available in multiple sizes and colorways</li>
              <li>Ideal for daily wear, gym, or casual outings</li>
            </ul>
          </div>
        )}

        {activeTab === "shipping" && (
          <div className="mt-10 text-gray-700 space-y-2">
            <p>
              Orders are processed within 1-2 days. Standard shipping delivers
              within 5-7 days.
            </p>
            <p>Free shipping is available on orders above $150.</p>
            <p>
              Returns are accepted within 7 days if unused and in original
              packaging.
            </p>
          </div>
        )}
      </div>

      {/* Latest Products / Swiper */}
      <div className="px-8 lg:px-12 py-12">
        <div className="relative">
          {/* Swiper Navigation */}
          <div className="product-swiper-prev absolute left-0 top-1/2 z-20 -translate-y-1/2 cursor-pointer text-2xl font-bold">
            ‹
          </div>
          <div className="product-swiper-next absolute right-0 top-1/2 z-20 -translate-y-1/2 cursor-pointer text-2xl font-bold">
            ›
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
            className="mt-4"
          >
            {products
              .filter((p) => p.id >= 5 && p.id <= 10)
              .map((p) => (
                <SwiperSlide key={p.id}>
                  <div className="product-item text-center relative group">
                    <div className="product-image w-full relative overflow-hidden rounded-lg">
                      <img
                        src={p.images}
                        alt={p.Productname}
                        className="w-full h-64 object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
                      />
                      {p.secondImage && (
                        <img
                          src={p.secondImage}
                          alt={p.Productname}
                          className="w-full h-64 object-cover rounded-lg absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        />
                      )}
                      <div className="product-icons gap-3 flex justify-center absolute inset-0 items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div
                          className="product-icon cursor-pointer bg-white p-2 rounded-full"
                          title="Add to Wishlist"
                          onClick={() => addTowishlist(p)}
                        >
                          <i className="bi bi-heart text-lg"></i>
                        </div>
                        <div
                          className="product-icon cursor-pointer bg-white p-2 rounded-full"
                          title="Add to Cart"
                          onClick={() => addtocart(p)}
                        >
                          <i className="bi bi-cart3 text-lg"></i>
                        </div>
                      </div>
                      {p.tag && (
                        <span
                          className={`badge text-white absolute top-2 left-2 text-xs px-2 py-1 rounded ${
                            p.tag === "New" ? "bg-red-600" : "bg-green-600"
                          }`}
                        >
                          {p.tag}
                        </span>
                      )}
                    </div>
                    <div className="mt-3">
                      <span className="price text-lg font-semibold">
                        {p.price}
                      </span>
                      <h3 className="title">{p.Productname}</h3>

                      {/* View Product Button */}
                      <Link
                        to={`/product/${p.id}`}
                        className="inline-block mt-2 px-4 py-2 bg-black text-white rounded hover:bg-orange-500 transition"
                      >
                        View Product
                      </Link>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
          </Swiper>
        </div>
      </div>
    </>
  );
}

export default ProductDetails;
