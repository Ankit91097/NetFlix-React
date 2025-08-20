
import React from "react";
import { FaPlay } from "react-icons/fa";

const Banner = () => {
  return (
    <section className="relative h-[70vh] text-white">
      <img
        className="w-full h-full object-cover"
        src="https://m.media-amazon.com/images/S/pv-target-images/18e74876598c9979f8edabb90149b46a7df83371683fcb167a5ad0be7b46f439._SX1080_FMjpg_.jpg"
        alt="Featured"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent"></div>
      <div className="absolute bottom-20 left-10">
        <h1 className="text-5xl font-bold">Wednesday</h1>
        <p className="mt-4 max-w-lg">
          Smart, sarcastic and a little dead inside, Wednesday Addams investigates a murder spree while making new friends.
        </p>
        <div className="mt-6 flex gap-4">
          <button className="px-6 py-2 bg-white flex items-center gap-2 text-black font-semibold rounded hover:bg-gray-300">
            <FaPlay /> Play
          </button>
          <button className="px-6 py-2 bg-gray-600 bg-opacity-70 rounded hover:bg-gray-500">
            More Info
          </button>
        </div>
      </div>
    </section>
  );
};

export default Banner;
