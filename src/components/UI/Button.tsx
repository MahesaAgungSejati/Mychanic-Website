import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'accent';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className, ...props }) => {
  const baseStyles = "px-6 py-2.5 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5";
  
  const variants = {
    primary: "bg-mychanic-light text-white hover:bg-mychanic-dark",
    outline: "border-2 border-mychanic-light text-mychanic-light hover:bg-mychanic-light hover:text-mychanic-dark",
    accent: "bg-mychanic-accent text-mychanic-dark hover:bg-yellow-400"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className || ''}`} {...props}>
      {children}
    </button>
  );
};

export default Button;