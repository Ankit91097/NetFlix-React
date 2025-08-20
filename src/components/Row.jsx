import React from "react";
import Card from "./Card";

const Row = ({ title, movies }) => {
  return (
    <div className="mb-10 px-2 sm:px-4 md:px-6">
      {/* Row Title */}
      <h2 className="text-white font-semibold text-base sm:text-lg md:text-xl mb-3">
        {title}
      </h2>

      {/* Horizontal Scroll */}
      <div className="flex space-x-4 overflow-x-auto scrollbar-hide scroll-smooth">
        {movies.map((movie) => (
          <Card key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Row;
