import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../App.css";

const MovieDetail = ({ movies }) => {
  const { title } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.title === title);

  if (!movie) return <p>Film non trouvé</p>;

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>{movie.title}</h1>
      <img src={movie.posterURL} alt={movie.title} style={{ width: "300px", borderRadius: "8px" }} />
      <p>{movie.description}</p>
      <p>{movie.note}/10</p>
      <h2>Bande-annonce</h2>
      <iframe
        width="560"
        height="315"
        src={movie.trailer}
        title="Bande-annonce"
        // frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
      <br />
      <button onClick={() => navigate("/")}>Retour à l'accueil</button>
    </div>
  );
};

export default MovieDetail;
