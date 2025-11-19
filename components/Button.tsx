import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyle = "px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    // Updated to Emerald/Sky gradient for "Bloom" theme
    primary: "bg-gradient-to-r from-emerald-400 to-sky-400 text-white shadow-lg hover:shadow-xl hover:from-emerald-500 hover:to-sky-500",
    secondary: "bg-white text-gray-700 shadow-md border border-sky-100 hover:bg-sky-50",
    outline: "border-2 border-sky-400 text-sky-600 hover:bg-sky-50"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;