import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import payment1 from "../assets/payment-1.png";
import payment2 from "../assets/payment-2.png";
import payment3 from "../assets/payment-3.png";
import payment4 from "../assets/payment-4.svg";
import payment6 from "../assets/payment-6.svg";

function Checkout() {
  const [deliveryOption, setDeliveryOption] = useState("ship");
  const [cartItems, setCartItems] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("");

  useEffect(() => {
    const savedcart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedcart);
  }, []);

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }
    toast.success("Order Placed Successfully");
    localStorage.removeItem("cart");
    setCartItems([]);
  };

  const totalPrice = cartItems.reduce(
    (acc, item) =>
      acc + parseFloat(item.price.replace("$", "")) * item.quantity,
    0
  );
  const estimatedTax = (totalPrice * 0.13).toFixed(2);

  const paymentOptions = [
    { name: "esewa", logo: payment1 },
    { name: "fonepay", logo: payment2 },
    { name: "mastercard", logo: payment3 },
    { name: "paypal", logo: payment4 },
    { name: "discover", logo: payment6 },
  ];

  return (
    <>
      <h2 className="text-center text-5xl mb-8 font-bold font-bricolage mt-[8%]">
        Checkout
      </h2>

      <div className="px-[6%] lg:px-[12%] py-[40px] grid gap-8 lg:grid-cols-12">
        {/* LEFT FORM */}
        <div className="lg:col-span-7 space-y-6">
          {/* Contact */}
          <div>
            <h5 className="mb-2 text-lg font-semibold">Contact</h5>
            <input
              type="email"
              required
              className="border p-3 w-full rounded-lg shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="Email or Mobile number"
            />
          </div>

          {/* Delivery */}
          <div>
            <h5 className="mb-2 text-lg font-semibold">Delivery</h5>
            <div className="flex gap-4 mb-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="deliveryOption"
                  checked={deliveryOption === "ship"}
                  onChange={() => setDeliveryOption("ship")}
                  className="accent-blue-600"
                />
                Ship
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="deliveryOption"
                  checked={deliveryOption === "pickup"}
                  onChange={() => setDeliveryOption("pickup")}
                  className="accent-blue-600"
                />
                Pickup in store
              </label>
            </div>

            {deliveryOption === "ship" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select className="border p-3 rounded-lg shadow-sm w-full">
                  <option value="Nepal">Nepal</option>
                  <option value="India">India</option>
                  <option value="China">China</option>
                  <option value="USA">USA</option>
                  <option value="France">France</option>
                </select>
                <input
                  type="text"
                  className="border p-3 rounded-lg shadow-sm w-full"
                  placeholder="First name"
                  required
                />
                <input
                  type="text"
                  className="border p-3 rounded-lg shadow-sm w-full"
                  placeholder="Last name"
                  required
                />
              </div>
            )}

            {deliveryOption === "pickup" && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-3">
                <div className="flex justify-between items-center mb-2">
                  <h6 className="font-semibold">Store Location</h6>
                  <a href="#" className="underline text-sm">
                    Change Location
                  </a>
                </div>
                <p className="text-red-700 font-medium">
                  No stores available with your item
                </p>
                <a href="#" className="underline text-red-700 mt-2 block">
                  Ship to address
                </a>
              </div>
            )}
          </div>

          {/* Address */}
          <div>
            <input
              type="text"
              className="border p-3 w-full rounded-lg shadow-sm"
              placeholder="Address"
              required
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
              <input
                type="text"
                className="border p-3 rounded-lg shadow-sm w-full"
                placeholder="City"
                required
              />
              <input
                type="text"
                className="border p-3 rounded-lg shadow-sm w-full"
                placeholder="Postal Code (optional)"
              />
            </div>
          </div>

          {/* Payment */}
          <div className="mt-6">
            <h4 className="font-semibold text-lg mb-2">Payment</h4>
            <p className="text-gray-500 mb-3">
              All transactions are secure and encrypted.
            </p>

            {/* Payment Options */}
            <div className="flex gap-4 mb-4 flex-wrap">
              {paymentOptions.map((p) => (
                <div
                  key={p.name}
                  className={`cursor-pointer border rounded-lg p-3 flex items-center gap-2 transition-shadow ${
                    paymentMethod === p.name
                      ? "border-blue-500 shadow-lg"
                      : "hover:shadow-md"
                  }`}
                  onClick={() => setPaymentMethod(p.name)}
                >
                  <img
                    src={p.logo}
                    alt={p.name}
                    className="w-12 h-8 object-contain"
                  />
                  <span className="font-medium">
                    {p.name.charAt(0).toUpperCase() + p.name.slice(1)}
                  </span>
                </div>
              ))}
            </div>

            {/* Card Details */}
            <div className="border rounded-lg p-4 bg-gray-50 space-y-3 shadow-sm">
              <input
                type="text"
                className="border p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Card number"
                required
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                  placeholder="Expiration date (MM/YY)"
                  required
                />
                <input
                  type="text"
                  className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                  placeholder="Security Code"
                  required
                />
              </div>
              <input
                type="text"
                className="border p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Name on Card"
                required
              />
            </div>

            <button
              className="w-full mt-4 p-3 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition"
              onClick={handlePlaceOrder}
            >
              Pay Now
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="card border-0 shadow-sm rounded-4 p-4">
            <h5 className="font-bold mb-3 font-bricolage">Order Summary</h5>
            {cartItems.length === 0 ? (
              <p className="text-gray-500">
                Your cart is empty.{" "}
                <Link to="/Cart" className="underline">
                  Go to Cart
                </Link>
              </p>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center mb-3 border-b pb-2"
                >
                  <img
                    src={item.image || item.images || "/placeholder.png"}
                    alt={item.Productname || item.name || "Product"}
                    className="rounded mr-3"
                    width="60"
                    height="60"
                    style={{ objectFit: "cover" }}
                  />
                  <div className="flex-grow">
                    <h6 className="mb-1 font-bricolage">
                      {item.Productname || item.name}
                    </h6>
                    <small className="text-gray-600">
                      Qty: {item.quantity}
                    </small>
                  </div>
                  <div className="font-semibold">
                    $
                    {(
                      parseFloat(item.price.replace("$", "")) * item.quantity
                    ).toFixed(2)}
                  </div>
                </div>
              ))
            )}

            {cartItems.length > 0 && (
              <>
                <hr />
                <div className="flex justify-between text-sm pt-2">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm pt-2">
                  <span>Estimated Tax</span>
                  <span>${estimatedTax}</span>
                </div>
                <div className="flex justify-between text-sm pt-2 font-semibold">
                  <span>Total</span>
                  <span>
                    ${(totalPrice + parseFloat(estimatedTax)).toFixed(2)}
                  </span>
                </div>
                <button
                  className="btn w-full mt-3 mb-5 p-2 bg-green-600 text-white rounded"
                  onClick={handlePlaceOrder}
                >
                  Place Order
                </button>
                <Link
                  to="/Cart"
                  className="btn p-2 rounded px-3 border w-full text-center"
                >
                  Back to Cart
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      <ToastContainer />
    </>
  );
}

export default Checkout;
