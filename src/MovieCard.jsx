import { useNavigate } from "react-router-dom";
import "./MovieCard.css";

function MovieCard({ movie }) {
  const navigate = useNavigate();

  // poster value illena skip
  if (!movie.poster || movie.poster.trim() === "") return null;

  return (
    <div
      className="card"
      onClick={() => navigate(`/movie/${movie.id}`)}
      style={{ cursor: "pointer" }}
    >
      <img
        className="card-img"
        src={movie.poster}
        alt={movie.title}
        onError={(e) => {
          // 👇 image load fail aana card-a hide pannum
          e.target.closest(".card").style.display = "none";
        }}
      />

      <h3 className="card-title">{movie.title}</h3>

      {movie.imdbRating && (
        <p className="card-rating">⭐ {movie.imdbRating}</p>
      )}
    </div>
  );
}

export default MovieCard;
