import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch("https://fooapi.com/api/movies")
      .then(res => res.json())
      .then(data => {
        const found = data.data.find(m => String(m.id) === id);
        setMovie(found);
      });
  }, [id]);

  if (!movie) return <h2 style={{ padding: "40px" }}>Loading...</h2>;

  return (
    <div style={{ padding: "40px" }}>
      <button onClick={() => navigate("/")}>⬅ Back</button>

      <h1>{movie.title}</h1>

      <img
        src={movie.poster || "https://via.placeholder.com/300x450"}
        alt={movie.title}
        style={{ width: "300px", borderRadius: "12px" }}
      />

      <p>⭐ {movie.imdbRating}</p>
      <p>{movie.plot}</p>
    </div>
  );
}

export default MovieDetails;
