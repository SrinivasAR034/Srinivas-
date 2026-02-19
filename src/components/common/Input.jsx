import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

const Input = ({ className, error, ...props }) => {
    return (
        <div className="w-full">
            <input
                className={twMerge(
                    "w-full px-4 py-3 rounded bg-[#333] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-netflix-red/50 transition",
                    error && "border-b-2 border-orange-500",
                    className
                )}
                {...props}
            />
            {error && <p className="text-orange-500 text-xs mt-1">{error}</p>}
        </div>
    );
};

export default Input;
