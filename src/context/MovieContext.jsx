import { createContext, useContext, useState } from 'react';

// OMDb API Key - In a real app, this should be in .env
// Using a fallback key for demo purposes if user doesn't provide one
const API_KEY = '6f03a8f2';
const BASE_URL = 'https://www.omdbapi.com/';

const MovieContext = createContext();

export const useMovies = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const searchMovies = async (query) => {
        if (!query) return;
        setLoading(true);
        setError(null);
        setSearchTerm(query);

        try {
            const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${query}`);
            const data = await response.json();

            if (data.Response === 'True') {
                setMovies(data.Search);
            } else {
                setMovies([]);
                setError(data.Error);
            }
        } catch (err) {
            setError('Failed to fetch movies. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const getMovieDetails = async (id) => {
        setLoading(true);
        try {
            const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`);
            const data = await response.json();
            return data;
        } catch (err) {
            setError('Failed to fetch movie details.');
            return null;
        } finally {
            setLoading(false);
        }
    };

    return (
        <MovieContext.Provider value={{ movies, loading, error, searchTerm, searchMovies, getMovieDetails }}>
            {children}
        </MovieContext.Provider>
    );
};
