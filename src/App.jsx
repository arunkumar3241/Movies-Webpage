import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import Carousel from "./Carousel";
import MovieCard from "./MovieCard";
import MovieDetails from "./MovieDetails";
import Footer from "./Footer";

function App() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("https://fooapi.com/api/movies")
      .then((res) => res.json())
      .then((data) => {
        // API structure: { data: [...] }
        setMovies(data.data);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      <Navbar />

      <Routes>
        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              <Carousel />

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                }}
              >
                {movies.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            </>
          }
        />

        {/* MOVIE DETAILS PAGE */}
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
