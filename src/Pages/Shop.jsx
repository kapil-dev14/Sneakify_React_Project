import React, { useState, useMemo } from "react";
import productData from "../Products.json";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import bannerImg from "../assets/bannerss.jpg";

// ---- Utility Functions ----
const formatPrice = (price) => Number(price.replace("$", ""));

const filterAndSortProducts = (products, option) => {
  let result = [...products];

  switch (option) {
    case "New":
    case "Sale":
      result = result.filter((p) => p.tag === option);
      break;
    case "high":
      result.sort((a, b) => formatPrice(b.price) - formatPrice(a.price));
      break;
    case "low":
      result.sort((a, b) => formatPrice(a.price) - formatPrice(b.price));
      break;
    default:
      break;
  }

  return result;
};

// ---- Product Card ----
const ProductCard = ({ product, addToCart, addToWishlist }) => (
  <div className="product-item text-center relative group border rounded-2xl shadow hover:shadow-lg transition duration-300 overflow-hidden">
    <div className="product-image relative overflow-hidden">
      <img
        src={product.images}
        alt={product.Productname}
        className="w-full h-auto transition-transform duration-300 group-hover:scale-105"
      />
      {product.secondImage && (
        <img
          src={product.secondImage}
          alt={product.Productname}
          className="w-full h-auto absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      )}

      {/* Icons */}
      <div className="absolute bottom-3 w-full flex justify-center gap-4 opacity-0 group-hover:opacity-100 transition duration-300">
        <button
          onClick={() => addToWishlist(product)}
          className="p-2 bg-white rounded-full shadow hover:bg-gray-100 transition"
          title="Add to Wishlist"
        >
          <i className="bi bi-heart text-lg text-gray-700 hover:text-orange-500 transition-colors duration-300"></i>
        </button>
        <button
          onClick={() => addToCart(product)}
          className="p-2 bg-white rounded-full shadow hover:bg-gray-100 transition"
          title="Add to Cart"
        >
          <i className="bi bi-cart3 text-lg text-gray-700 hover:text-orange-500 transition-colors duration-300"></i>
        </button>
      </div>

      {/* Badge */}
      {product.tag && (
        <span
          className={`absolute top-3 left-3 text-xs px-2 py-1 rounded text-white ${
            product.tag === "New" ? "bg-red-600" : "bg-green-600"
          }`}
        >
          {product.tag}
        </span>
      )}
    </div>

    {/* Content */}
    <Link
      to={`/product/${product.id}`}
      className="block no-underline text-black"
    >
      <div className="pt-3">
        {product.oldPrice ? (
          <div className="price">
            <span className="line-through text-gray-400 mr-2">
              {product.oldPrice}
            </span>
            <span className="font-bold text-red-600">{product.price}</span>
          </div>
        ) : (
          <span className="font-semibold">{product.price}</span>
        )}
        <h3 className="text-base font-medium mt-1">{product.Productname}</h3>
      </div>
    </Link>
  </div>
);

function Shop() {
  const [filterSortOption, setFilterSortOption] = useState("all");

  // Memoized products
  const displayedProducts = useMemo(
    () => filterAndSortProducts(productData, filterSortOption),
    [filterSortOption]
  );

  // LocalStorage actions
  const addToWishlist = (product) => {
    const existing = JSON.parse(localStorage.getItem("wishlist")) || [];
    if (!existing.some((p) => p.id === product.id)) {
      localStorage.setItem("wishlist", JSON.stringify([...existing, product]));
      window.dispatchEvent(new Event("wishlistUpdated"));
      toast.success(`${product.Productname} added to your wishlist`);
    } else {
      toast.info(`${product.Productname} is already in your wishlist`);
    }
  };

  const addToCart = (product) => {
    const existing = JSON.parse(localStorage.getItem("cart")) || [];
    if (!existing.some((p) => p.id === product.id)) {
      localStorage.setItem("cart", JSON.stringify([...existing, product]));
      window.dispatchEvent(new Event("cartUpdated"));
      toast.success(`${product.Productname} added to your cart`);
    } else {
      toast.info(`${product.Productname} is already in your cart`);
    }
  };

  return (
    <>
      {/* Banner */}
      <div
        className="relative flex justify-center items-center h-[28rem] bg-cover bg-center"
        style={{ backgroundImage: `url(${bannerImg})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="text-center z-10 animate-fadeIn">
          <h6 className="uppercase text-white text-lg tracking-widest">
            Sneakify
          </h6>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-3 tracking-tight">
            <span className="text-orange-400">Our</span> Shop
          </h1>
        </div>
      </div>

      {/* Filter & Products */}
      <div className="px-[8%] lg:px-[12%] py-8">
        <div className="flex justify-between items-center flex-wrap gap-3 mb-6">
          <div className="text-gray-600 text-[1.1rem]">
            Showing <strong>{displayedProducts.length}</strong> product
            {displayedProducts.length !== 1 && "s"} for "
            {filterSortOption === "all"
              ? "All"
              : filterSortOption.charAt(0).toUpperCase() +
                filterSortOption.slice(1)}
            "
          </div>

          <select
            value={filterSortOption}
            onChange={(e) => setFilterSortOption(e.target.value)}
            className="py-2 px-3 rounded text-base min-w-[260px] bg-gray-100 border-0"
          >
            <option value="all">All</option>
            <option value="New">New Product</option>
            <option value="Sale">Sale Product</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {/* Product Grid */}
        {displayedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {displayedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
                addToWishlist={addToWishlist}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-10">No products found.</p>
        )}
      </div>

      <ToastContainer position="top-right" autoClose={1500} />
    </>
  );
}

export default Shop;
