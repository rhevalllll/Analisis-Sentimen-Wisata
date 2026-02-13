import React from "react";
import grafik from "../assets/grafik.png";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <div className="container section-full" id="home">
      <div className="row align-items-center">

        {/* Animasi gambar (kiri) */}
        <motion.div
          className="col-md-6"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <img src={grafik} className="img-fluid" alt="grafik" />
        </motion.div>

        {/* Animasi teks (kanan) */}
        <motion.div
          className="col-md-6"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.3 }}
        >
          <h2 className="fw-bold">
            Analisis Sentimen Wisata Yogyakarta <br />
            Menggunakan Teknologi NLP
          </h2>

          <p className="mt-3">
            Telusuri pola opini wisatawan berdasarkan ribuan ulasan digital
            menggunakan metode Support Vector Machine (SVM).
          </p>

          {/* Tombol Aksi */}
          <div className="d-flex align-items-center gap-4 mt-4">

            <Link to="/analysis">
              <button className="btn btn-custom px-4">
                Mulai Analisis
              </button>
            </Link>

            <Link to="/analysis-chart">
              <button className="btn btn-custom px-4">
                Analisis Grafik
              </button>
            </Link>

          </div>

        </motion.div>

      </div>
    </div>
  );
}
