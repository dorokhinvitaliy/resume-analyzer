
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Input: React.FC<InputProps> = ({ label, ...props }) => {
  return (
    <div className="relative">
      <input
        className="w-full bg-transparent border border-brand-border rounded-full py-3 px-5 text-brand-light placeholder-transparent peer focus:outline-none focus:ring-1 focus:ring-brand-light focus:border-brand-light"
        placeholder={label}
        {...props}
      />
      <label className="absolute left-5 -top-2.5 text-brand-gray bg-brand-dark px-1 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-brand-gray peer-placeholder-shown:top-3.5 peer-focus:-top-2.5 peer-focus:text-brand-light peer-focus:text-sm">
        {label}
      </label>
    </div>
  );
};

export default Input;
