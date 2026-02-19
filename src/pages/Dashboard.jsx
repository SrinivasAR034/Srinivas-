import { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import MovieCard from '../components/movies/MovieCard';
import SearchBar from '../components/movies/SearchBar';
import { useMovies } from '../context/MovieContext';

const Dashboard = () => {
    const { movies, loading, error, searchTerm, searchMovies } = useMovies();

    // Load some initial movies (e.g., "Avengers") if empty
    useEffect(() => {
        if (!movies.length && !searchTerm) {
            searchMovies('Avengers');
        }
    }, []);

    return (
        <div className="min-h-screen bg-netflix-black pb-10">
            <Navbar />

            {/* Hero / Banner Area */}
            <div className="relative h-[400px] w-full bg-[url('https://wallpapers.com/images/hd/avengers-endgame-desktop-q9r17f4q910w01h9.jpg')] bg-cover bg-center masking-gradient">
                <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/0 to-netflix-black"></div>
                <div className="absolute bottom-0 left-0 w-full p-8 pb-16">
                    <h1 className="text-4xl font-bold mb-2 drop-shadow-lg">Featured Today</h1>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-20 relative z-10">
                <SearchBar />

                <div className="mt-12">
                    {searchTerm && <h2 className="text-2xl font-bold mb-6">Results for "{searchTerm}"</h2>}
                    {!searchTerm && <h2 className="text-2xl font-bold mb-6">Trending Now</h2>}

                    {loading && (
                        <div className="flex justify-center items-center py-20">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-netflix-red"></div>
                        </div>
                    )}

                    {error && <p className="text-red-500 text-center">{error}</p>}

                    {!loading && !error && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                            {movies.map((movie) => (
                                <MovieCard key={movie.imdbID} movie={movie} />
                            ))}
                        </div>
                    )}

                    {!loading && !error && movies.length === 0 && (
                        <p className="text-center text-gray-500 py-10">No movies found. Try searching for something else.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
