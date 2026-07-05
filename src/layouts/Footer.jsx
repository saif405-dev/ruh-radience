import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaHeart,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="relative bg-slate-950 border-t border-cyan-500/20 overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/10 blur-3xl rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-14">

        {/* Top */}
        <div className="grid md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold text-white">
              Ruh <span className="text-cyan-400">&</span> Radiance
            </h2>

            <p className="mt-4 text-gray-400 leading-7">
              Your trusted companion for mental wellness, emotional healing,
              and personal growth. We believe every journey deserves care,
              compassion, and confidence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>
                <Link to="/" className="hover:text-cyan-400 transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-cyan-400 transition">
                  About
                </Link>
              </li>

              <li>
                <Link to="/services" className="hover:text-cyan-400 transition">
                  Services
                </Link>
              </li>

              <li>
                <Link
                  to="/appointment"
                  className="hover:text-cyan-400 transition"
                >
                  Appointment
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-cyan-400 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-5">
              Follow Us
            </h3>

            <div className="flex gap-4">

              <a
                href="/"
                aria-label="Facebook"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 hover:bg-cyan-500 hover:text-white transition duration-300"
              >
                <FaFacebookF />
              </a>

              <a
                href="/"
                aria-label="Instagram"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-pink-400 hover:bg-pink-500 hover:text-white transition duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="/"
                aria-label="LinkedIn"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 hover:bg-blue-500 hover:text-white transition duration-300"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="/"
                aria-label="GitHub"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-gray-700 hover:text-white transition duration-300"
              >
                <FaGithub />
              </a>

            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Ruh & Radiance. All Rights Reserved.
          </p>

          <p className="flex items-center gap-2 text-gray-500 text-sm">
            Made with
            <FaHeart className="text-red-500 animate-pulse" />
            by Saifuddin Mondal
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;