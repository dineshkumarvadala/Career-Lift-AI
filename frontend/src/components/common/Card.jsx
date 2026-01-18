import React from 'react';

const Card = ({
  children,
  title,
  subtitle,
  icon,
  className = '',
  hoverable = false,
  onClick
}) => {
  const hoverStyles = hoverable ? 'hover:shadow-lg transition-shadow duration-200 cursor-pointer' : '';

  return (
    <div
      className={`bg-white rounded-lg shadow-md p-6 ${hoverStyles} ${className}`}
      onClick={onClick}
    >
      {icon && (
        <div className="mb-4 text-blue-600">
          {icon}
        </div>
      )}
      {title && (
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          {title}
        </h3>
      )}
      {subtitle && (
        <p className="text-gray-600 mb-4">
          {subtitle}
        </p>
      )}
      <div className="text-gray-700">
        {children}
      </div>
    </div>
  );
};

export default Card;
