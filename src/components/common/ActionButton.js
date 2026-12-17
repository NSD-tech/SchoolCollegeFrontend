import React from 'react';

export default function ActionButton({ children, variant = 'green', type = 'button', ...props }) {
  return <button type={type} className={`btn btn-${variant}`} {...props}>{children}</button>;
}
