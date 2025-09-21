import React from 'react';

const FormInput = ({ 
  variant = 'text', 
  label, 
  error, 
  className = '', 
  options = [],
  ...props 
}) => {
  const baseClasses = 'w-full px-3 py-2 border border-gray-300 rounded-md-custom focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent';
  const errorClasses = error ? 'border-red-500 focus:ring-red-500' : '';
  
  const renderInput = () => {
    switch (variant) {
      case 'textarea':
        return (
          <textarea
            className={`${baseClasses} ${errorClasses} ${className}`}
            rows="4"
            {...props}
          />
        );
      case 'select':
        return (
          <select
            className={`${baseClasses} ${errorClasses} ${className}`}
            {...props}
          >
            <option value="">Select an option</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      case 'radio':
        return (
          <div className="space-y-2">
            {options.map((option) => (
              <label key={option.value} className="flex items-center space-x-2">
                <input
                  type="radio"
                  className="text-primary focus:ring-primary"
                  value={option.value}
                  {...props}
                />
                <span className="body">{option.label}</span>
              </label>
            ))}
          </div>
        );
      default:
        return (
          <input
            type={variant}
            className={`${baseClasses} ${errorClasses} ${className}`}
            {...props}
          />
        );
    }
  };
  
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-text mb-1">
          {label}
        </label>
      )}
      {renderInput()}
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default FormInput;