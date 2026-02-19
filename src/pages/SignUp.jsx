import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

const SignUp = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        try {
            await signup(email, password, name);
            navigate('/dashboard');
        } catch (err) {
            setError('Failed to create account. User might already exist.');
        }
    };

    return (
        <div className="relative w-full h-screen bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg')] bg-cover bg-center">
            <div className="bg-black/60 fixed top-0 left-0 w-full h-full"></div>

            <div className="fixed w-full px-4 py-24 z-50">
                <div className="max-w-[450px] mx-auto bg-black/75 text-white rounded-md p-10">
                    <h1 className="text-3xl font-bold mb-8">Sign Up</h1>
                    {error && <p className="p-3 bg-netflix-red/20 border border-netflix-red my-2 text-sm text-red-500 rounded">{error}</p>}

                    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
                        <Input
                            type="text"
                            placeholder="Full Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                        <Input
                            type="email"
                            placeholder="Email"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <Input
                            type="password"
                            placeholder="Password"
                            autoComplete="new-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <Button className="bg-netflix-red py-3 text-white font-bold my-2 rounded">
                            Sign Up
                        </Button>

                        <p className="text-gray-500 mt-4">
                            Already subscribed to Netflix?{' '}
                            <Link to="/login" className="text-white hover:underline cursor-pointer">
                                Sign In
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
