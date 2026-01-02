import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  // Load cart from localStorage once
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const initializedCart = savedCart.map((item) => ({
      ...item,
      quantity: item.quantity || 1, // initialize quantity if missing
    }));
    setCartItems(initializedCart);
  }, []);

  // Update quantity
  const updateQuantity = (id, type) => {
    const updated = cartItems.map((item) => {
      if (item.id === id) {
        const currentQty = item.quantity || 1;
        if (type === "increase") return { ...item, quantity: currentQty + 1 };
        if (type === "decrease")
          return { ...item, quantity: currentQty > 1 ? currentQty - 1 : 1 };
      }
      return item;
    });
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  // Remove item
  const removeItem = (id) => {
    const updated = cartItems.filter((item) => item.id !== id);
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
    window.dispatchEvent(new Event("cartUpdated"));
    toast.error("Item removed from cart");
  };

  // Calculate total safely
  const totalPrice = cartItems.reduce((acc, item) => {
    const priceNum = parseFloat(item.price?.replace("$", "")) || 0;
    const qty = item.quantity || 1;
    return acc + priceNum * qty;
  }, 0);

  return (
    <>
      {/* Breadcrumb */}
      <ol className="section-banner py-3 relative">
        <li className="relative">
          <Link to="/">Home</Link>
        </li>
        <li className="relative active">
          <span className="ps-5">Cart</span>
        </li>
      </ol>

      {/* Cart Section */}
      <div className="py-[8%] lg:px-[12%] my-5">
        <h2 className="text-center text-4xl mb-4 font-bold">
          <i className="bi bi-heart text-orange-500"></i> Your Cart
        </h2>

        {cartItems.length === 0 ? (
          <div className="text-center">
            <p className="lead mb-4">Your Cart is empty</p>
            <Link to="/" className="btn py-2 px-3 rounded">
              Back to Shop
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Cart Items */}
            <div className="lg:col-span-8">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white shadow-md rounded-4 mb-3 p-3"
                >
                  <div className="grid grid-cols-12 items-center gap-4">
                    <div className="col-span-3">
                      <img
                        src={item.image || item.images}
                        alt={item.Productname}
                        className="w-full rounded-3"
                      />
                    </div>
                    <div className="col-span-9 flex flex-col md:flex-row justify-between items-center">
                      <div className="text-start w-full">
                        <h5 className="mb-2 font-bold font-bricolage">
                          {item.Productname}
                        </h5>
                        <p className="text-black mb-1 font-semibold font-bricolage">
                          <span className="font-normal">Price:</span>{" "}
                          {item.price}
                        </p>
                        <p className="text-black mb-1 font-semibold font-bricolage">
                          <span className="font-normal">Total:</span> $
                          {(
                            parseFloat(item.price?.replace("$", "")) *
                            item.quantity
                          ).toFixed(2)}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 mt-3 md:mt-0">
                        <button
                          className="btn w-[25px] h-[25px] rounded-sm text-lg font-bold"
                          onClick={() => updateQuantity(item.id, "decrease")}
                        >
                          -
                        </button>
                        <span className="px-2 font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          className="btn w-[25px] h-[25px] rounded-sm text-lg font-bold"
                          onClick={() => updateQuantity(item.id, "increase")}
                        >
                          +
                        </button>
                        <button
                          className="btn px-2 py-1 rounded ml-2"
                          onClick={() => removeItem(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart Summary */}
            <div className="lg:col-span-4">
              <div className="card border-0 shadow-sm rounded-4 p-4">
                <h4 className="font-bold font-bricolage mb-4">Cart Summary</h4>
                <hr />
                <div className="flex justify-between mt-2 mb-3">
                  <span>Total Items</span>
                  <span className="font-bold font-bricolage">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
                <Link
                  to="/checkout"
                  className="btn px-2 py-1 rounded block text-center"
                >
                  Proceed to checkout
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Toast */}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </div>
    </>
  );
}

export default Cart;
