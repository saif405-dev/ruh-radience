import React from "react";
import NavLink from "./NavLink";

const Navbar = () => {
  return (
    <nav className="bg-slate-900 text-white p-4 flex justify-between">
      <h2 className="text-xl text-sky-400">Ruh&Radiance</h2>

      <div className="space-x-4">
        <NavLink to="/" text="Home" />
        <NavLink to="/services" text="Services" />
        <NavLink to="/about" text="About" />
        <NavLink to="/contact" text="Contact" />
      </div>
    </nav>
  );
};

export default Navbar;