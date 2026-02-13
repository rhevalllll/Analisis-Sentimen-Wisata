import React from "react";
import ilustrasi from "../assets/ilustrasi.png";

export default function Tentang() {
  return (
    <div className="container section-full" id="tentang">
      <div className="row align-items-center">
        <div className="col-md-6">
          <img src={ilustrasi} className="img-fluid" alt="ilustrasi" />
        </div>

        <div className="col-md-6">
          <h2 className="fw-bold">Analisis Sentimen Wisata Yogyakarta</h2>
          <p className="mt-3">
            Proyek berbasis data yang menggunakan teknologi Natural Language Processing (NLP) 
            untuk menganalisis sentimen dari ribuan ulasan wisata di Daerah Istimewa Yogyakarta.
          </p>
        </div>
      </div>
    </div>
  );
}
