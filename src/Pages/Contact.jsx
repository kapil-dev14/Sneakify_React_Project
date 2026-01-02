import React from "react";
import bannerImg from "../assets/bannerss.jpg";

function Contact() {
  return (
    <>
      {/* Banner Section */}
      <section className="mt-20">
        <div className="px-[8%] lg:px-[12%] py-12 text-center">
          <h2 className="text-3xl font-bold">Keep In Touch with Us</h2>
          <p className="mt-2 text-gray-600">
            Be the first to know about new sneaker launches and exclusive
            offers.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {/* Address Box */}
            <div className="p-6 bg-white shadow-md rounded-2xl hover:shadow-lg transition">
              <i className="ri-map-pin-line text-3xl mb-3 text-blue-600"></i>
              <h5 className="text-xl font-semibold mb-2">Address</h5>
              <p>Kaps IT Solutions, 2nd Floor, Kaps Complex</p>
              <p className="mb-4">Newroad, Kathmandu</p>
              <a
                href="https://goo.gl/maps/HxQjmdTqNvjxFj4B7"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 font-semibold hover:underline"
              >
                Get Directions
              </a>
            </div>

            {/* Contact Info Box */}
            <div className="p-6 bg-white shadow-md rounded-2xl hover:shadow-lg transition">
              <i className="ri-phone-line text-3xl mb-3 text-green-600"></i>
              <h5 className="text-xl font-semibold mb-2">Contact</h5>
              <p>
                <strong>Mobile:</strong> +977 9746904676
              </p>
              <p>
                <strong>Mobile:</strong> +977 9709563830
              </p>
              <p>
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:kapildevbelbase32@gmail.com"
                  className="text-blue-600 hover:underline"
                >
                  kapildevbelbase32@gmail.com
                </a>
              </p>
            </div>

            {/* Hours Box */}
            <div className="p-6 bg-white shadow-md rounded-2xl hover:shadow-lg transition">
              <i className="ri-time-line text-3xl mb-3 text-purple-600"></i>
              <h5 className="text-xl font-semibold mb-2">Hours of Operation</h5>
              <p>
                <strong>Sun – Thu:</strong> 08:30 – 20:30
              </p>
              <p>
                <strong>Fri & Sat:</strong> 10:00 – 22:00
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="px-[8%] lg:px-[12%] mt-12">
        <iframe
          title="Our Location"
          className="rounded-2xl w-full h-96 shadow-md"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3433.3227193237108!2d85.31001002016193!3d27.703382503332648!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb185513c2cf25%3A0xc6ff074728d034c1!2sNew%20Rd%2C%20Kathmandu%2044600!5e1!3m2!1sen!2snp!4v1757599629774!5m2!1sen!2snp"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>

      {/* Message Form */}
      <section className="text-center mt-16 px-4">
        <h2 className="text-3xl font-bold mb-8">Send A Message</h2>
        <form className="max-w-3xl mx-auto space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <textarea
            placeholder="Your Message"
            className="w-full border border-gray-300 px-4 py-2 rounded-lg h-32 focus:ring-2 focus:ring-blue-500 outline-none"
          ></textarea>
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </form>
      </section>
    </>
  );
}

export default Contact;
