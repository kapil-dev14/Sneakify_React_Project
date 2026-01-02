import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setWishlist(storedWishlist);
    setCart(storedCart);
  }, []);

  const removeFromWishlist = (productId) => {
    const updatedWishlist = wishlist.filter((item) => item.id !== productId);
    setWishlist(updatedWishlist);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
    window.dispatchEvent(new Event("cartUpdated"));
    toast.error("Item removed from wishlist");
  };

  const addToCart = (product) => {
    const existingProduct = cart.find((item) => item.id === product.id);
    let updatedCart;
    if (existingProduct) {
      updatedCart = cart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      updatedCart = [...cart, { ...product, quantity: 1 }];
    }
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));

    toast.success(`${product.Productname} added to your cart!`);
  };

  return (
    <>
      {/* Breadcrumb */}
      <ol className="section-banner py-3 relative text-gray-600 flex gap-2 text-sm">
        <li>
          <Link to="/" className="hover:text-orange-500 transition">
            Home
          </Link>
        </li>
        <li className="text-gray-400">/</li>
        <li className="text-orange-500 font-semibold">Wishlist</li>
      </ol>

      {/* Page Content */}
      <div className="py-[8%] lg:px-[12%] my-5">
        <h2 className="text-center text-4xl mb-8 font-bold flex items-center justify-center gap-2">
          <i className="bi bi-heart text-orange-500"></i> Your Wishlist
        </h2>

        {wishlist.length === 0 ? (
          <div className="text-center">
            <p className="text-gray-500 mb-4">Your Wishlist is empty</p>
            <Link
              to="/shop"
              className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition inline-flex items-center gap-2 shadow-md"
            >
              <i className="ri-shopping-bag-line"></i>
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlist.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden flex flex-col"
              >
                {/* Image */}
                <div className="relative h-56 bg-gray-100">
                  <img
                    src={
                      product.image ||
                      product.images ||
                      "/images/placeholder.jpg"
                    }
                    alt={product.Productname}
                    className="w-full h-full object-cover"
                  />
                  {product.tag && (
                    <span
                      className={`absolute top-2 right-2 px-2 py-1 text-xs font-semibold text-white rounded-lg ${
                        product.tag === "New" ? "bg-red-500" : "bg-green-600"
                      }`}
                    >
                      {product.tag}
                    </span>
                  )}
                </div>

                {/* Details */}
                <div className="flex flex-col p-4 flex-1">
                  <h5 className="text-lg font-semibold mb-1">
                    {product.Productname}
                  </h5>
                  <p className="text-xl font-bold text-orange-500">
                    {product.price}
                  </p>

                  {/* Buttons */}
                  <div className="mt-auto flex gap-2 pt-4">
                    <button
                      className="flex-1 bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition shadow-md"
                      onClick={() => addToCart(product)}
                    >
                      <i className="ri-shopping-cart-line mr-1"></i> Add to Cart
                    </button>
                    <button
                      className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-red-500 hover:text-white transition shadow-md"
                      onClick={() => removeFromWishlist(product.id)}
                    >
                      <i className="ri-delete-bin-line mr-1"></i> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Toast */}
        <ToastContainer />
      </div>
    </>
  );
}

export default Wishlist;
