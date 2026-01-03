import { useDispatch } from "react-redux";
import { setSelectedMovie } from "../reducers/selectedMovieReducer";

const MovieCard = ({ movie }) => {
  const dispatch = useDispatch();

  const truncate = (text, max = 120) =>
    text?.length > max ? text.slice(0, max) + "..." : text;

  return (
    <article
      className="movie-card"
      onClick={() => dispatch(setSelectedMovie(movie.id))}
    >
      <img
        src={`https://image.tmdb.org/t/p/w342${
          movie.poster_path || movie.backdrop_path
        }`}
        alt={movie.title}
      />
      <div>
        <h3>{movie.title}</h3>
        <p>{truncate(movie.overview)}</p>
      </div>
    </article>
  );
};

export default MovieCard;
