"use client";

import Image from "next/image";
import React, { useState } from "react";
import dotGroupTop from "@/assets/images/dot-group-top.svg";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    companyName: "",
    inquiryType: "",
    message: "",
  });

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    console.log("Form submitted:", formData);
    // Handle form submission
  };

  return (
    <div className="min-h-screen bg-gray-50 relative overflow-hidden">
      {/* Dot Pattern Top */}
      <div className="absolute top-8 left-8">
        <Image
          src={dotGroupTop}
          alt=""
          width={180}
          className="absolute right-28 top-0 pointer-events-none"
        />
      </div>

      <div className="container mx-auto px-4 py-16 flex flex-col lg:flex-row gap-8 items-start justify-between max-w-7xl">
        {/* Left Section - Contact Info */}
        <div className="lg:w-1/2 space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Contact Us
            </h1>
            <p className="bg-gradient-to-r from-[#CD6028] from-[11%] to-[#3E6EB4] to-[100%] bg-clip-text text-transparent">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industrys.
            </p>
          </div>

          {/* U.S. Office */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <h3 className="text-lg font-semibold text-gray-900">
                U.S. Office
              </h3>
            </div>
            <div className="text-gray-600 text-sm space-y-1">
              <p>Aaptia Technologies Inc.</p>
              <p>
                Located on the 15th Floor, in the City of Tower County of Kent
                Zip Code 19901
              </p>
            </div>
          </div>

          {/* India Office */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <h3 className="text-lg font-semibold text-gray-900">
                India Office
              </h3>
            </div>
            <div className="text-gray-600 text-sm space-y-1">
              <p>Aaptia Technologies Private Limited</p>
              <p>
                UNIT-707, Lotus Trade Centre, Sitladevi Nagar, New Link Road,
                Near D.N.Nagar, Andheri West, Mumbai, Maharashtra 400053
              </p>
            </div>
          </div>
        </div>

        {/* Right Section - Contact Form */}
        <div className="lg:w-1/2 w-full max-w-xl">
          <div className="bg-white rounded-2xl shadow-lg px-16 py-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input
                type="tel"
                name="phoneNumber"
                placeholder="Phone Number"
                value={formData.phoneNumber}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
              <input
                type="text"
                name="companyName"
                placeholder="Company Name"
                value={formData.companyName}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>

            <div className="mb-4">
              <input
                type="text"
                name="inquiryType"
                placeholder="Inquiry Type"
                value={formData.inquiryType}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>

            <div className="mb-6">
              <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-sm"
              ></textarea>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-full transition-colors duration-200"
            >
              Send Inquiry
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-blue-600 text-white py-6 h-52 -mt-52">
        <div className="container  p-10 w-2/4 ">
          <p className="text-sm mb-2">
            © 2025 by Aaptia Technologies Private Limited CIN
            U72999MH2017PTC305488
          </p>
          <p className="text-sm mt-5">
            Registered Address: B-1, 192/A, Sector- 4, Aliganj, Lucknow,
            Lucknow, Uttar Pradesh, India, 226020
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
