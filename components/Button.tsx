import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary';
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className, ...props }) => {
  const baseClasses =
    'w-full rounded-full py-3 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-dark focus:ring-brand-light disabled:pointer-events-none disabled:opacity-50';

  const variantClasses = {
    primary: 'bg-brand-light text-brand-dark hover:bg-gray-300',
    secondary: 'border border-brand-light text-brand-light hover:bg-brand-gray-dark',
    tertiary: 'text-brand-light hover:text-gray-300',
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
