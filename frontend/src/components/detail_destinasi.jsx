import React from "react";
import { useParams } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import img1 from "../assets/d1.jpeg";
import img2 from "../assets/d2.jpeg";
import img3 from "../assets/d3.jpeg";
import img4 from "../assets/d4.jpeg";
import img5 from "../assets/d5.jpeg";

export default function DetailDestinasi() {
  const { id } = useParams();

  const data = [
    {
      img: img1,
      name: "Goa Pindul",
      desc: "Goa Pindul adalah gua yang eksotik dengan aliran sungai bawah tanah di Gunungkidul. Rasakan petualangan menyusurinya dengan ban pelampung dan bermain di kolam dengan cahaya surga.",
      svm: { positif: 70, netral: 20, negatif: 10 },
    },
    {
      img: img2,
      name: "Obelix Sea View",
      desc: "Destinasi wisata populer di Yogyakarta yang menawarkan pemandangan laut selatan yang menakjubkan dari atas bukit, terutama saat matahari terbenam. Terletak di Kabupaten Gunung Kidul, tempat ini terkenal dengan spot foto estetis dan fasilitas hiburan yang beragam.",
      svm: { positif: 65, netral: 25, negatif: 10 },
    },
    {
      img: img3,
      name: "Heha Sky View",
      desc: "HeHa Sky View sangat populer dan bisa dijangkau dalam 30 menit saja dari Kota Jogja. HeHa Sky View berisi tempat selfie, food stall, dan resto. Tempatnya sangat instagramable, banyak spot foto keren dengan pemandangan langit dan Kota Jogja dari ketinggian. ",
      svm: { positif: 80, netral: 10, negatif: 10 },
    },
    {
      img: img4,
      name: "Keraton Ngayogyakarta",
      desc: "destinasi wisata edukasi yang menampilkan kebudayaan dan sejarah Jawa. Pengunjung dapat menjelajahi kompleks keraton, melihat koleksi museum, menyaksikan pertunjukan seni tradisional seperti tari dan wayang, serta mempelajari filosofi Jawa yang mendalam. Selain itu, di sekitar keraton terdapat banyak tempat wisata lain yang menarik, seperti Taman Sari dan Benteng Vredeburg.",
      svm: { positif: 75, netral: 15, negatif: 10 },
    },
    {
      img: img5,
      name: "Ullen Sentalu Museum",
      desc: " museum yang menampilkan budaya dan kehidupan para bangsawan Dinasti Mataram (Kasunanan Surakarta, Kesultanan Yogyakarta, Praja Mangkunegaran, dan Kadipaten Pakualaman) beserta koleksi bermacam-macam batik (baik gaya Yogyakarta maupun Surakarta).",
      svm: { positif: 85, netral: 10, negatif: 5 },
    },
  ];

  const item = data[id];
  const chartData = [
    { name: "Positif", value: item.svm.positif },
    { name: "Netral", value: item.svm.netral },
    { name: "Negatif", value: item.svm.negatif },
  ];

  const COLORS = ["#00eaff", "#ffd700", "#ff4b4b"];

  return (
    <>
      {/* NAVBAR DI PALING ATAS */}
      <Navbar />

      <div className="container text-center mt-5 pt-5">

        {/* TITLE */}
        <h2
          className="fw-bold"
          style={{
            fontFamily: "Poppins",
            fontSize: "32px",
            marginBottom: "25px",
          }}
        >
          {item.name}
        </h2>

        {/* IMAGE */}
        <img
          src={item.img}
          alt={item.name}
          style={{
            width: "70%",
            borderRadius: "18px",
            marginBottom: "20px",
          }}
        />

        {/* DESCRIPTION */}
        <p
          className="mx-auto"
          style={{
            width: "70%",
            fontSize: "16px",
            opacity: "0.92",
            fontFamily: "Poppins",
            marginBottom: "50px",
          }}
        >
          {item.desc}
        </p>

        {/* CHART SECTION */}
        <div className="row justify-content-center">
          {/* BAR CHART */}
          <div className="col-md-4 mb-5">
            <h4 className="mb-3" style={{ fontFamily: "Poppins" }}>
              Bar Chart
            </h4>

            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="#fff" />
                <YAxis stroke="#fff" />
                <Tooltip />
                <Bar dataKey="value">
                  {chartData.map((entry, i) => (
                    <Cell key={i} fill={COLORS[i]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      <Footer />
    </>
  );
}
