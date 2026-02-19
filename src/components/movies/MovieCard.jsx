import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
    return (
        <Link to={`/movie/${movie.imdbID}`} className="block transform transition duration-300 hover:scale-105">
            <div className="relative rounded overflow-hidden shadow-lg group">
                <img
                    src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
                    alt={movie.Title}
                    className="w-full h-auto object-cover aspect-[2/3]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <h3 className="text-white font-bold text-lg leading-tight">{movie.Title}</h3>
                    <p className="text-gray-300 text-sm">{movie.Year}</p>
                </div>
            </div>
        </Link>
    );
};

export default MovieCard;
