// src/App.jsx
import React from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Card from "./components/Card";
import Row from "./components/Row";
import { movies, popularmovies, trending } from "./data/movies";

const App = () => {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <Banner />
      <div className="bg-black min-h-screen p-6">
      <Row title="Watch It Again" movies={movies} />
      <Row title="Popular Movies" movies={popularmovies} />
      <Row title="Trending" movies={trending} />
    </div>
    </div>
  );
};

export default App;
