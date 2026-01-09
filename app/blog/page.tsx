import React from "react";
import dotGroupTop from "@/assets/images/dot-group-top.svg";
import dotGroupBottom from "@/assets/images/dot-group-bottom.svg";
import Image from "next/image";

const Blogs = () => {
  return (
    <section className="relative  py-24 overflow-hidden">
      {/* Dot patterns */}
      <Image
        src={dotGroupBottom}
        alt=""
        width={180}
        className="absolute top-20 left-24 pointer-events-none"
      />
      <Image
        src={dotGroupTop}
        alt=""
        width={180}
        className="absolute right-28 top-72 pointer-events-none"
      />

      {/* Heading */}
      <div className="text-center mb-24">
        <h2 className="text-5xl font-semibold text-[#2A2A2A] mb-6">
          Blogs
        </h2>

        <p className="max-w-3xl mx-auto text-lg leading-relaxed bg-gradient-to-r from-[#CD6028] from-[11%] to-[#3E6EB4] to-[100%] bg-clip-text text-transparent">
            Lorem Ipsum is simply dummy text
            of the printing and typesetting industry.
            Lorem Ipsum has been the industry’s standard.
        </p>
      </div>

      {/* Cards */}
      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
        {[
          "How AI is Revolutionizing Document Management for Enterprises",
          "Top 5 Fraud Prevention Strategies for Financial Institutions",
          "The Future of OCR: From Basic Extraction to AI-Driven Intelligence",
        ].map((title, idx) => (
          <div key={idx} className="relative">
            {/* Gradient offset block */}
            <div className="absolute -left-5 w-[410px] top-40 h-32  rounded-2xl bg-gradient-to-r from-purple-500 to-blue-400" />

            {/* Card */}
            <div className="relative bg-white rounded-2xl p-7 z-10">
              <h3 className="text-gray-900 font-semibold text-lg leading-snug mb-2">
                {title}
              </h3>

              <p className="text-sm text-blue-500 mb-4">
                24 July, 2023
              </p>

              <p className="text-sm text-gray-600 leading-relaxed">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry’s standard dummy text
                ever since the 1500s, when an unknown printer took a galley of
                type and...
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex justify-center gap-4 mt-28">
        <button className="w-11 h-11 rounded-lg bg-blue-600 flex items-center justify-center hover:bg-blue-700 transition">
          <span className="text-white text-xl leading-none">←</span>
        </button>
        <button className="w-11 h-11 rounded-lg bg-blue-600 flex items-center justify-center hover:bg-blue-700 transition">
          <span className="text-white text-xl leading-none">→</span>
        </button>
      </div>
    </section>
  );
};

export default Blogs;
