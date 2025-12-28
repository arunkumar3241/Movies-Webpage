import { useNavigate } from "react-router-dom";
import "./MovieCard.css";

function MovieCard({ movie }) {
  const navigate = useNavigate();

  return (
    <div
      className="card"
      onClick={() => navigate(`/movie/${movie.id}`)}
      style={{ cursor: "pointer" }}
    >
      <img
        className="card-img"
        src={movie.poster || "https://via.placeholder.com/300x450"}
        alt={movie.title}
      />

      <h3 className="card-title">{movie.title}</h3>
      <p className="card-rating">⭐ {movie.imdbRating}</p>
    </div>
  );
}

export default MovieCard;
