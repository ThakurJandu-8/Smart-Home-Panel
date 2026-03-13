import React from 'react';

const MagneticButton = ({ children, className = "" }) => {
  return (
    <div className={className}>
      {children}
    </div>
  );
};

export default MagneticButton;
