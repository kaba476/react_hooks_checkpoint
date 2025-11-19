import { useNavigate } from "react-router-dom";
import "../App.css";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  return (
    <div className="movie-card" onClick={() => navigate(`/movie/${movie.title}`)} style={{ cursor: "pointer" }}>
      <img src={movie.posterURL} alt={movie.title} />
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>
      <p> {movie.note}/10</p>
    </div>
  );
};

export default MovieCard;
