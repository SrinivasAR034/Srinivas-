import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user is logged in on mount
        const storedUser = localStorage.getItem('netflix_user_session');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const signup = (email, password, name) => {
        // Check if user already exists (mock backend)
        const existingUsers = JSON.parse(localStorage.getItem('netflix_users') || '[]');
        if (existingUsers.find(u => u.email === email)) {
            throw new Error('User already exists');
        }

        const newUser = { email, password, name };
        existingUsers.push(newUser);
        localStorage.setItem('netflix_users', JSON.stringify(existingUsers));

        // Auto login after signup
        login(email, password);
    };

    const login = (email, password) => {
        const existingUsers = JSON.parse(localStorage.getItem('netflix_users') || '[]');
        const textUsers = existingUsers; // For debugging if needed

        const validUser = existingUsers.find(u => u.email === email && u.password === password);

        if (validUser) {
            // Create session (exclude password from session storage for "security")
            const sessionUser = { email: validUser.email, name: validUser.name };
            localStorage.setItem('netflix_user_session', JSON.stringify(sessionUser));
            setUser(sessionUser);
        } else {
            throw new Error('Invalid email or password');
        }
    };

    const logout = () => {
        localStorage.removeItem('netflix_user_session');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
