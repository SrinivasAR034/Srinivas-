import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Button from '../components/common/Button';

const Landing = () => {
    return (
        <div className="relative h-screen w-full bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg')] bg-cover bg-center">
            <div className="absolute inset-0 bg-black/60 bg-gradient-to-t from-black via-transparent to-black/60"></div>

            <Navbar />

            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
                <h1 className="text-5xl md:text-6xl font-bold max-w-4xl mb-4">
                    Unlimited movies, TV shows, and more.
                </h1>
                <p className="text-2xl font-normal mb-8">
                    Watch anywhere. Cancel anytime.
                </p>
                <p className="text-xl mb-6">
                    Ready to watch? Enter your email to create or restart your membership.
                </p>

                <div className="flex flex-col md:flex-row gap-4 w-full max-w-2xl justify-center items-center">
                    <input
                        type="email"
                        placeholder="Email address"
                        className="w-full md:w-2/3 px-4 py-3 rounded bg-black/40 border border-gray-500 text-white placeholder-gray-400 focus:bg-black/60 focus:outline-none focus:border-white transition"
                    />
                    <Link to="/signup" className="w-full md:w-auto">
                        <Button className="w-full text-2xl py-3 px-8 flex items-center justify-center gap-2">
                            Get Started <span className="text-3xl">&rsaquo;</span>
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Landing;
