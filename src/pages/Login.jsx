import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            setError('Failed to log in. Please check your credentials.');
        }
    };

    return (
        <div className="relative w-full h-screen bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg')] bg-cover bg-center">
            <div className="bg-black/60 fixed top-0 left-0 w-full h-full"></div>

            <div className="fixed w-full px-4 py-24 z-50">
                <div className="max-w-[450px] h-[600px] mx-auto bg-black/75 text-white rounded-md">
                    <div className="max-w-[320px] mx-auto py-16">
                        <h1 className="text-3xl font-bold mb-8">Sign In</h1>
                        {error && <p className="p-3 bg-netflix-red/20 border border-netflix-red my-2 text-sm text-red-500 rounded">{error}</p>}

                        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
                            <Input
                                type="email"
                                placeholder="Email"
                                autoComplete="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <Input
                                type="password"
                                placeholder="Password"
                                autoComplete="current-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <Button className="bg-netflix-red py-3 text-white font-bold my-2 rounded">
                                Sign In
                            </Button>

                            <div className="flex justify-between items-center text-sm text-gray-500">
                                <p><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="mr-2" /> Remember me</label></p>
                                <p>Need Help?</p>
                            </div>

                            <p className="text-gray-500 mt-8">
                                New to Netflix?{' '}
                                <Link to="/signup" className="text-white hover:underline cursor-pointer">
                                    Sign up now
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
