import React from "react";

const Button = ({ text, onClick}) => {
  return (
    <button 
    onClick={onClick}
    className="bg-blue-600 text-white px-5 py-2 rounded">
      {text}
    </button>
  );
};

export default Button;