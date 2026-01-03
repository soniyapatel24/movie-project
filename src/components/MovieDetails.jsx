import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { clearSelectedMovie } from "../reducers/selectedMovieReducer";

const API_KEY = "e366d974f73ae203397850eadc7bce1f";

const MovieDetails = ({ movieId }) => {
    const dispatch = useDispatch();
    const [data, setData] = useState(null);
    const [cast, setCast] = useState([]);
    const [trailer, setTrailer] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            axios.get(
                `https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}`
            ),
            axios.get(
                `https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${API_KEY}`
            ),
            axios.get(
                `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${API_KEY}`
            ),
        ])
            .then(([details, credits, videos]) => {
                setData(details.data);
                setCast(credits.data.cast.slice(0, 6));
                setTrailer(
                    videos.data.results.find((v) => v.type === "Trailer")
                );
            })
            .finally(() => setLoading(false));
    }, [movieId]);

    if (loading) return <div className="modal">Loading...</div>;
    if (!data) return <div>Error loading movie</div>;

    return (
        <div className="modal">
                <button onClick={() => dispatch(clearSelectedMovie())}>
                    ✕ Close
                </button>

            <img
                className="backdrop"
                src={`https://image.tmdb.org/t/p/original${data.backdrop_path}`}
                alt=""
            />

            <div className="details">
                <img
                    src={`https://image.tmdb.org/t/p/w342${data.poster_path}`}
                    alt={data.title}
                />

                <div>
                    <h2>{data.title}</h2>
                    <p>⭐ {data.vote_average}</p>
                    <p>{new Date(data.release_date).getFullYear()}</p>
                    <p>{data.runtime} min</p>
                    <p>{data.genres.map((g) => g.name).join(", ")}</p>
                    <p>{data.overview}</p>
                </div>
            </div>

            {trailer && (
                <iframe
                    title="trailer"
                    width="95%"
                    height="400"
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    paddingTop="50px"
                    src={`https://www.youtube.com/embed/${trailer.key}`}
                    allowFullScreen
                />
            )}

            <h3 style={{ fontWeight: "bold" }}>Cast</h3>
            <div className="cast">
                {cast.map((c) => (
                    <p key={c.id}>{c.name}</p>
                ))}
            </div>
        </div>
    );
};

export default MovieDetails;
