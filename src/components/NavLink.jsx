import React from "react";
import { Link } from "react-router-dom";

const NavLink = ({ to, text }) => {
  return (
    <Link to={to} className="hover:text-sky-400">
      {text}
    </Link>
  );
};

export default NavLink;