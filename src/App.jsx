import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import Header from "./components/Header";
import Carousel from "./components/Carousel";
import MovieCard from "./components/MovieCard";
import MovieDetails from "./components/MovieDetails";
import { initializeMovies } from "./reducers/movieReducer";

const API_KEY = "e366d974f73ae203397850eadc7bce1f";

function App() {
  const dispatch = useDispatch();
  const movies = useSelector((state) => state.movies);
  const selectedMovie = useSelector((state) => state.selectedMovie);

  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
      )
      .then((res) => dispatch(initializeMovies(res.data.results)))
      .catch(console.error);
  }, [dispatch]);

  if (selectedMovie) {
    return <MovieDetails movieId={selectedMovie} />;
  }

  return (
    <>
      <Header />
      <div className="container">
        <Carousel items={movies.slice(0, 8)} />
        <div className="grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
