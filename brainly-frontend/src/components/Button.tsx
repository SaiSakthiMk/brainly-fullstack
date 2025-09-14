import type { ReactElement } from "react";

interface ButtonProps {
    variant: "primary" | "secondary";
    text: string;
    StartIcon?: ReactElement; // make optional
    onClick?: () => void;
}

const variantClasses = {
    primary: "bg-purple-600 text-white",
    secondary: "bg-purple-200 text-purple-400",
};

const defaultStyles = "px-4 py-2 rounded-md flex gap-2 items-center";

export function Button({ variant, text, StartIcon, onClick }: ButtonProps) {
    return (
        <button 
            className={`${variantClasses[variant]} ${defaultStyles}`} 
            onClick={onClick}
        >
            {StartIcon && <span>{StartIcon}</span>}
            {text}
        </button>
    );
}
