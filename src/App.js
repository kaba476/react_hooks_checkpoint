import React, { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";

import './App.css';

function App() {
  
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "Un film de science-fiction avec des rêves imbriqués.",
      posterURL: "https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SY679_.jpg",
      note: 9,
    },
    {
      title: "Interstellar",
      description: "Voyage à travers l'espace et le temps.",
      posterURL: "https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SY679_.jpg",
      note: 8,
    },
    {
      title: "The Dark Knight",
      description: "Batman affronte le Joker à Gotham City.",
      posterURL: "https://tse1.mm.bing.net/th/id/OIP.Z-abpaw6SQyGf6THsACc4wHaEK?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
      note: 9,
    },
     {
      title: "Timbuktu",
      description: "Timbuktu est un film dramatique franco-mauritanien de 2014",
      posterURL: "https://www.trigon-film.org/en/shop/Posters_One_Sheet/Timbuktu/cover_full.jpg",
      note: 9,
    },
  ]);


  const [titleFilter, setTitleFilter] = useState("");
  const [noteFilter, setNoteFilter] = useState("");

  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    note: "",
  });

  //mettre à jour
  const handleChange = (e) => {
    setNewMovie({ ...newMovie, [e.target.name]: e.target.value });
  };


  //ajouter un nouveau film dans la liste.
  
  const handleAddMovie = () => {
    if (!newMovie.title || !newMovie.description || !newMovie.posterURL || !newMovie.note) {
      alert("Veuillez remplir tous les champs !");
      return;
    }
    setMovies([...movies, { ...newMovie, note: Number(newMovie.note) }]);
    setNewMovie({ title: "", description: "", posterURL: "", note: "" });
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      (noteFilter === "" || movie.note >= Number(noteFilter))
  );

  return (
      <div className="app-container">
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>🎬 Ma Collection de Films</h1>

      
      <Filter setTitleFilter={setTitleFilter} setNoteFilter={setNoteFilter} />

     
      <div style={{ margin: "20px" }}>
        <h2>Ajouter un nouveau film</h2>
        <input
          type="text"
          name="title"
          placeholder="Titre"
          value={newMovie.title}
          onChange={handleChange}
          style={{ margin: "5px" }}
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={newMovie.description}
          onChange={handleChange}
          style={{ margin: "5px" }}
        />
        <input
          type="text"
          name="posterURL"
          placeholder="URL du poster"
          value={newMovie.posterURL}
          onChange={handleChange}
          style={{ margin: "5px" }}
        />
        <input
          type="number"
          name="note"
          placeholder="Note"
          value={newMovie.note}
          onChange={handleChange}
          style={{ margin: "5px" }}
        />
        <button onClick={handleAddMovie} style={{ margin: "5px" }}>
          Ajouter
        </button>
      </div>

      
      <MovieList movies={filteredMovies} />
    </div>
    </div>
  );
}

export default App;
