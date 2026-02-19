import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

const Button = ({ children, variant = 'primary', className, ...props }) => {
    const baseStyles = "px-4 py-2 rounded font-semibold transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-netflix-red text-white hover:bg-red-700",
        secondary: "bg-gray-500/50 text-white hover:bg-gray-500/70",
        outline: "border border-white/50 text-white hover:bg-white/10",
        ghost: "text-white hover:text-gray-300",
    };

    return (
        <button
            className={twMerge(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
