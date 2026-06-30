import React from "react";

const Button = ({
  text,
  onClick,
  type = "button",
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 ${className}`}
    >
      {text}
    </button>
  );
};

export default Button;