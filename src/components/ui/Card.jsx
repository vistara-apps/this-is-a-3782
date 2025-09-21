import React from 'react';

const Card = ({ children, variant = 'default', className = '' }) => {
  const baseClasses = 'bg-surface rounded-lg-custom shadow-card';
  
  const variants = {
    default: 'p-md-custom',
    withImage: 'overflow-hidden'
  };
  
  return (
    <div className={`${baseClasses} ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
};

const CardHeader = ({ children, className = '' }) => (
  <div className={`p-md-custom pb-sm-custom ${className}`}>
    {children}
  </div>
);

const CardContent = ({ children, className = '' }) => (
  <div className={`p-md-custom pt-0 ${className}`}>
    {children}
  </div>
);

const CardTitle = ({ children, className = '' }) => (
  <h3 className={`heading ${className}`}>
    {children}
  </h3>
);

export { Card, CardHeader, CardContent, CardTitle };