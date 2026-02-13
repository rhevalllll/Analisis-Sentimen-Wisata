import React from "react";
import logo from "../assets/logo.png";
import { motion } from "framer-motion";

function Navbar() {
  return (
    <motion.nav
      className="navbar navbar-expand-lg navbar-custom px-4 py-3"
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <a className="navbar-brand d-flex align-items-center" href="#">
        <img src={logo} width="50" alt="logo" />
      </a>

      <button
        className="navbar-toggler bg-light"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto gap-4">
          <li className="nav-item">
            <a className="nav-link text-white fw-semibold" href="/">
              Home
            </a>
          </li>

          <li className="nav-item">
            <a className="nav-link text-white fw-semibold" href="/#destinasi">
              Destinasi
            </a>
          </li>

          <li className="nav-item">
            <a className="nav-link text-white fw-semibold" href="/#tentang">
              Tentang
            </a>
          </li>

          <li className="nav-item">
            <a className="btn btn-custom" href="/analysis">Mulai Analisis</a>
          </li>
        </ul>
      </div>
    </motion.nav>
  );
}

export default Navbar;
