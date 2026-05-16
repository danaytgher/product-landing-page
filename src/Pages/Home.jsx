import React from "react";
import image from '../Assets/shirt.jpg'

export const Home = () => {
  return (
    <div className="flex flex-col md:flex-row space-x-6 items-center justify-between h-[calc(100vh-4rem]">
      <div className="m:w-1/2 text-center md:text-left">
        <h1 className=" text-3xl md:text-4xl lg:text-6xl text-6xl font-bold mb-4 font-serif">Ultimate Comfort Premium Cotton Shirt</h1>
        <p className="text-lg text-gray-700 mb-8 font-sans">
          Discover The Ultimate in Comfort and Style With our Premium
          CottonShirt.Made From 100% High-quality Cotton, This Shirt is Designed
          to Offer an Unparalleled Soft Touch and Breathability.
        </p>
        <div className="">
          <button className="bg-sky-600 text-amber-300 border border-sky-600 py-2 px-6 font-semicolon hover:bg-sky-800">Shop Now</button>
          <button className="bg-white m-5 text-sky-600 py-2 px-6 font-semibold border border-sky-600 hover:bg-gray-300">Learn More</button>
        </div>
      </div>
      <div className="w-1/2 flex justify-center mt-12 md:mt-0">
        <img src={image} alt=""  className=""/>
      </div>
    </div>
  );
};
