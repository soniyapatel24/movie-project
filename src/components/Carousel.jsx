import { useState } from "react";

const Carousel = ({ items = [] }) => {
    const [index, setIndex] = useState(0);

    if (!items.length) return null;

    const prev = () =>
        setIndex((index - 1 + items.length) % items.length);
    const next = () => setIndex((index + 1) % items.length);

    return (
        <div className="carousel">
            <div id="btns">
                <button className="btn" onClick={prev}>‹</button>
                <button className="btn" onClick={next}>›</button>
            </div>
            <img
                src={`https://image.tmdb.org/t/p/w780${items[index].backdrop_path
                    }`}
                alt={items[index].title}
            />

        </div>
    );
};

export default Carousel;
