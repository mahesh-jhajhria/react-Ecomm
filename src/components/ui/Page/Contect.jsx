import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-50 p-6">
      {/* Container */}
      <div className="bg-white rounded-lg shadow-lg max-w-5xl w-full p-6 md:p-12 grid md:grid-cols-2 gap-8 animate-fade-in-up">
        
        {/* Left Side - Contact Info */}
        <div className="space-y-6">
          {[
            {
              icon: <FaMapMarkerAlt className="text-blue-600 text-xl" />,
              title: "Our Address",
              text: "123 Zaptro Street, New Delhi, India",
            },
            {
              icon: <FaPhoneAlt className="text-green-600 text-xl" />,
              title: "Phone Number",
              text: "+91 9876543210",
            },
            {
              icon: <FaEnvelope className="text-red-500 text-xl" />,
              title: "Email Address",
              text: "support@zaptro.com",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg shadow hover:shadow-md hover:scale-105 transform transition duration-300 animate-fade-in"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              {item.icon}
              <div>
                <h3 className="font-semibold text-gray-800">{item.title}</h3>
                <p className="text-gray-600">{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side - Contact Form */}
        <div>
          <h1 className="text-2xl font-bold text-blue-700 mb-6 text-center">Contact Us</h1>
          <form className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium">Name</label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-2 border rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium">Email</label>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-2 border rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium">Message</label>
              <textarea
                placeholder="Write your message..."
                rows="4"
                className="w-full p-2 border rounded mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition w-full"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(40px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.6s ease forwards; }
          .animate-fade-in-up { animation: fadeInUp 0.8s ease forwards; }
        `}
      </style>
    </div>
  );
};

export default Contact;
