import React from "react";

/**
 * Props:
 *  - label: string
 *  - onClick: function
 *  - typeStyle: "primary" | "secondary" (affects className)
 */
const PrimaryButton = ({ label, onClick, typeStyle = "primary", className = "" }) => {
  const base = "btn";
  const styleClass = typeStyle === "secondary" ? "btn-secondary" : "btn-primary";
  return (
    <button onClick={onClick} className={`${base} ${styleClass} ${className}`}>
      {label}
    </button>
  );
};

export default PrimaryButton;
