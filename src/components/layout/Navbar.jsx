import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../common/Button';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="fixed top-0 w-full z-50 flex items-center justify-between p-4 bg-gradient-to-b from-black/80 to-transparent">
            <Link to={user ? "/dashboard" : "/"} className="text-netflix-red text-3xl font-bold uppercase tracking-tighter cursor-pointer">
                NETFLIX
            </Link>

            <div>
                {user ? (
                    <div className="flex items-center gap-4">
                        <span className="text-white hidden sm:block">Welcome, {user.name || 'User'}</span>
                        <Button variant="primary" onClick={handleLogout} className="text-sm px-3 py-1">
                            Sign Out
                        </Button>
                    </div>
                ) : (
                    <Link to="/login">
                        <Button variant="primary" className="text-sm px-4 py-1">
                            Sign In
                        </Button>
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
