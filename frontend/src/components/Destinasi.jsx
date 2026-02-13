import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import img1 from "../assets/d1.jpeg";
import img2 from "../assets/d2.jpeg";
import img3 from "../assets/d3.jpeg";
import img4 from "../assets/d4.jpeg";
import img5 from "../assets/d5.jpeg";

export default function Destinasi() {
  const data = [
    { img: img1, name: "Ibarbo Park", desc: "Taman rekreasi dengan berbagai wahana dan fasilitas keluarga." },
    { img: img2, name: "Obelix Sea View", desc: "Destinasi modern dengan pemandangan laut yang memukau." },
    { img: img3, name: "Heha Sky View", desc: "Spot foto hits dengan pemandangan kota dari ketinggian." },
    { img: img4, name: "Jalan Malioboro", desc: "Pusat perbelanjaan dan budaya yang ikonik di Yogyakarta." },
    { img: img5, name: "Pantai Watu Kodok", desc: "Pantai indah dengan batu karang unik di Gunungkidul." },
  ];

  return (
    <div className="container section-full" id="destinasi">
      <h2 className="section-title">
        Destinasi Wisata Populer di Yogyakarta
      </h2>

      <div className="row justify-content-center gap-3">
        {data.map((d, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="col-md-2 card-destinasi"
          >
            <Link
              to={`/destinasi/${i}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <img src={d.img} className="img-fluid rounded" alt={d.name} />
              <p className="mt-2 fw-semibold">{d.name}</p>
              <p className="desc">{d.desc}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      <p className="mt-4 text-center px-5">
        Yogyakarta dikenal sebagai kota dengan warisan budaya yang kaya, sejarah yang panjang, dan berbagai destinasi wisata utama di Indonesia. Selain candi-candi bersejarah yang luar biasa, kota ini juga menawarkan kehidupan lokal yang kental dengan tradisi. 
Anda akan menemukan banyak hal unik di Yogyakarta, mulai dari keraton yang masih aktif, suasana Jalan Malioboro yang ramai, hingga aktivitas petualangan seru di sekitar kota. Keistimewaan Yogyakarta adalah kombinasi antara sejarah, budaya, dan alam yang menciptakan pengalaman wisata yang tak terlupakan.
      </p>
    </div>
  );
}
