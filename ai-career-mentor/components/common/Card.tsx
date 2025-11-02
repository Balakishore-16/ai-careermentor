import React from 'react';

interface CardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ title, children, className }) => {
  return (
    <div className={`bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md border border-slate-200 dark:border-slate-700 ${className}`}>
      <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">{title}</h3>
      <div className="text-slate-600 dark:text-slate-300">{children}</div>
    </div>
  );
};

export default Card;