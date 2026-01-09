import React from "react";

import docImg from "@/assets/images/DocSim.svg";
import dots from "@/assets/images/dot-group-bottom.svg";
import combinedShapeCircleRight from "@/assets/images/combinedShapeCircleRight.svg";
import combinedShapeCircle from "@/assets/images/combined-Shape-circle.svg";
import Image from "next/image";

const Products = () => {
  return (
    <section className="relative   overflow-hidden mt-32">
      {/* Top Left Dots */}
      <Image
        src={dots}
        width={180}
        alt=""
        className="absolute top-0 left-16 opacity-80 pointer-events-none"
      />

      {/* Section Heading */}
      <div className="text-center mb-28">
        <p className="bg-gradient-to-r from-[#CD6028] from-[11%] to-[#3E6EB4] to-[100%] bg-clip-text text-transparent text-md tracking-wide mb-2">
          features and benefits.
        </p>
        <h2 className="text-4xl md:text-5xl font-semibold">
          Our Products
        </h2>
      </div>

      {/* Content */}
      <div className=" h-[600px] relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        {/* LEFT CONTENT */}
        <div>
          {/* Gradient Pill */}
          <span className="inline-block mb-6 px-6 py-2 text-white rounded-full text-sm font-medium bg-gradient-to-r from-orange-500 to-blue-500">
            DocSim
          </span>

          <h3 className="text-3xl font-semibold  mb-6">
            AI-Powered Document Similarity Engine
          </h3>

          {/* Features */}
          <div className="mb-6">
            <p className="font-semibold mb-2 text-gray-300">Features:</p>
            <ul className="space-y-2 text-gray-400 text-sm leading-relaxed">
              <li>• Detects near-duplicates and tampered documents.</li>
              <li>
                • Identifies fraudulent patterns across large repositories.
              </li>
              <li>• Multi-language support for global adaptability.</li>
            </ul>
          </div>

          {/* Benefits */}
          <div className="mb-10">
            <p className="font-semibold mb-2 text-gray-300">Benefits:</p>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>• Save 30% time on manual checks.</li>
              <li>• Reduce document fraud by up to 40%.</li>
            </ul>
          </div>

          {/* Buttons */}
          <div className="flex gap-6">
            <button className="px-8 py-3 text-white rounded-full bg-blue-600 hover:bg-blue-700 transition">
              Learn More
            </button>
            <button className="text-white px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-600 transition">
              Schedule a Demo
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex justify-center items-center">
          {/* Combined Shape Background */}
          <Image
            src={combinedShapeCircleRight}
            alt=""
            className="absolute -right-48 w-[760px] pointer-events-none"
          />

          {/* Image Card */}
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
            <Image src={docImg} alt="DocSim" className="w-[420px] h-auto" />
          </div>
        </div>
      </div>

      <div className=" h-[600px] relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        {/* LEFT CONTENT */}
        <div className="relative flex justify-center items-center">
          {/* Combined Shape Background */}
          <Image
            src={combinedShapeCircle}
            alt=""
            className="absolute -left-48 w-[760px] pointer-events-none"
          />

          {/* Image Card */}
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
            <Image src={docImg} alt="DocSim" className="w-[420px] h-auto" />
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div>
          {/* Gradient Pill */}
          <span className="inline-block mb-6 px-6 py-2 text-white  rounded-full text-sm font-medium bg-gradient-to-r from-orange-500 to-blue-500">
            DocSim
          </span>

          <h3 className="text-3xl font-semibold  mb-6">
            AI-Powered Document Similarity Engine
          </h3>

          {/* Features */}
          <div className="mb-6">
            <p className="font-semibold mb-2 text-gray-300">Features:</p>
            <ul className="space-y-2 text-gray-400 text-sm leading-relaxed">
              <li>• Detects near-duplicates and tampered documents.</li>
              <li>
                • Identifies fraudulent patterns across large repositories.
              </li>
              <li>• Multi-language support for global adaptability.</li>
            </ul>
          </div>

          {/* Benefits */}
          <div className="mb-10">
            <p className="font-semibold mb-2 text-gray-300">Benefits:</p>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>• Save 30% time on manual checks.</li>
              <li>• Reduce document fraud by up to 40%.</li>
            </ul>
          </div>

          {/* Buttons */}
          <div className="flex gap-6">
            <button className="px-8 py-3 text-white rounded-full bg-blue-600 hover:bg-blue-700 transition">
              Learn More
            </button>
            <button className="text-white px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-600 transition">
              Schedule a Demo
            </button>
          </div>
        </div>
      </div>

      <div className=" h-[600px] relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        {/* LEFT CONTENT */}
        <div>
          {/* Gradient Pill */}
          <span className="inline-block mb-6 px-6 py-2 text-white rounded-full text-sm font-medium bg-gradient-to-r from-orange-500 to-blue-500">
            DocSim
          </span>

          <h3 className="text-3xl font-semibold  mb-6">
            AI-Powered Document Similarity Engine
          </h3>

          {/* Features */}
          <div className="mb-6">
            <p className="font-semibold mb-2 text-gray-300">Features:</p>
            <ul className="space-y-2 text-gray-400 text-sm leading-relaxed">
              <li>• Detects near-duplicates and tampered documents.</li>
              <li>
                • Identifies fraudulent patterns across large repositories.
              </li>
              <li>• Multi-language support for global adaptability.</li>
            </ul>
          </div>

          {/* Benefits */}
          <div className="mb-10">
            <p className="font-semibold mb-2 text-gray-300">Benefits:</p>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>• Save 30% time on manual checks.</li>
              <li>• Reduce document fraud by up to 40%.</li>
            </ul>
          </div>

          {/* Buttons */}
          <div className="flex gap-6">
            <button className="px-8 py-3 text-white rounded-full bg-blue-600 hover:bg-blue-700 transition">
              Learn More
            </button>
            <button className="text-white px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-600 transition">
              Schedule a Demo
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex justify-center items-center">
          {/* Combined Shape Background */}
          <Image
            src={combinedShapeCircleRight}
            alt=""
            className="absolute -right-48 w-[760px] pointer-events-none"
          />

          {/* Image Card */}
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
            <Image src={docImg} alt="DocSim" className="w-[420px] h-auto" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
