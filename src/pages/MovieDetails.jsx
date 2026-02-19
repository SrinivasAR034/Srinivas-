import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Calendar, Clock } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Button from '../components/common/Button';
import { useMovies } from '../context/MovieContext';

const MovieDetails = () => {
    const { id } = useParams();
    const { getMovieDetails } = useMovies();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetails = async () => {
            setLoading(true);
            const data = await getMovieDetails(id);
            setMovie(data);
            setLoading(false);
        };
        fetchDetails();
    }, [id, getMovieDetails]);

    if (loading) return (
        <div className="min-h-screen bg-netflix-black flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-netflix-red"></div>
        </div>
    );

    if (!movie) return (
        <div className="min-h-screen bg-netflix-black flex items-center justify-center text-white">
            Movie not found.
        </div>
    );

    return (
        <div className="min-h-screen bg-netflix-black text-white pb-20">
            <Navbar />

            <div className="relative w-full h-[500px] md:h-[70vh]">
                <div
                    className="absolute inset-0 bg-cover bg-center masking-gradient"
                    style={{ backgroundImage: `url(${movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/1500x800'})` }}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-black/40 to-transparent"></div>
                </div>

                <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 flex flex-col md:flex-row gap-8 items-end">
                    <img
                        src={movie.Poster}
                        alt={movie.Title}
                        className="hidden md:block w-48 rounded shadow-2xl border-2 border-white/20"
                    />
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-md">{movie.Title}</h1>

                        <div className="flex flex-wrap gap-4 items-center text-sm md:text-base text-gray-300 mb-6">
                            <span className="flex items-center gap-1"><Star className="text-yellow-400 w-4 h-4" /> {movie.imdbRating}</span>
                            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {movie.Year}</span>
                            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {movie.Runtime}</span>
                            <span className="border border-gray-500 px-2 rounded text-xs">{movie.Rated}</span>
                            <span className="text-white">{movie.Genre}</span>
                        </div>

                        <div className="flex gap-4 mb-8">
                            <Button className="flex items-center gap-2 text-lg px-8 py-2">
                                Play
                            </Button>
                            <Button variant="secondary" className="flex items-center gap-2 text-lg px-8 py-2">
                                My List
                            </Button>
                        </div>

                        <p className="text-lg text-gray-200 max-w-2xl leading-relaxed mb-4">{movie.Plot}</p>

                        <div className="text-sm text-gray-400">
                            <p><span className="text-gray-200 font-semibold">Director:</span> {movie.Director}</p>
                            <p><span className="text-gray-200 font-semibold">Cast:</span> {movie.Actors}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-8">
                <Link to="/dashboard" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition">
                    <ArrowLeft /> Back to Dashboard
                </Link>
            </div>
        </div>
    );
};

export default MovieDetails;
