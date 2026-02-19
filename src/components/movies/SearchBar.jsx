import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { useMovies } from '../../context/MovieContext';
import { useDebounce } from '../../hooks/useDebounce';

const SearchBar = () => {
    const [query, setQuery] = useState('');
    const { searchMovies } = useMovies();
    const debouncedQuery = useDebounce(query, 500);

    useEffect(() => {
        if (debouncedQuery && debouncedQuery.length > 2) {
            searchMovies(debouncedQuery);
        }
    }, [debouncedQuery, searchMovies]);

    return (
        <div className="relative w-full max-w-md mx-auto mt-[-25px] z-20">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search for movies..."
                    className="w-full pl-10 pr-4 py-3 rounded-full bg-black/80 border border-gray-600 text-white focus:outline-none focus:border-white focus:bg-black transition shadow-lg"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </div>
        </div>
    );
};

export default SearchBar;
