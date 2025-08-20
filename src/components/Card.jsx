import React from "react";

const Card = ({ movie }) => {
  return (
    <div
      className="
        relative 
        min-w-[200px] sm:min-w-[220px] md:min-w-[240px] lg:min-w-[260px]
        mr-4 cursor-pointer overflow-hidden rounded-md
      "
    >
      {/* Poster Wrapper */}
      <div className="h-52 overflow-hidden rounded-md">
        <img
          src={movie.image}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
      </div>

      {/* Movie Title */}
      <h1 className="mt-2 text-white text-sm sm:text-base font-medium truncate">
        {movie.title}
      </h1>
    </div>
  );
};

export default Card;
