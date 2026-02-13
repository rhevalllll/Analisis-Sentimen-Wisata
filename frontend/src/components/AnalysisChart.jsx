console.log("FILE ANALYSIS CHART TERLOAD!");
console.log("RENDER ANALYSIS CHART COMPONENT");


import { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Navbar";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

export default function AnalysisChart() {
  const [place, setPlace] = useState("");
  const [chartData, setChartData] = useState(null);
  const [comments, setComments] = useState([]);
  const [page, setPage] = useState(0);

  const places = [
    "Ibarbo Park",
    "Obelix Sea View",
    "HeHa Sky View",
    "Jalan Malioboro",
    "Pantai Watu Kodok",
    "Sindu Kusuma Edu Park",
    "Taman Pelangi",
  ];

  const COLORS = {
    Positif: "#2ECC71",
    Negatif: "#E74C3C",
    Netral: "#F1C40F",
  };

  // ======================================================
  // FETCH COMMENTS
  // ======================================================
  const fetchComments = async () => {
    if (!place) return;

    try {
      console.log("FETCH COMMENTS CALLED:", place);

      const res = await axios.get(
        `http://127.0.0.1:5000/comments/${place.toLowerCase()}`
      );

      console.log("FROM API COMMENTS:", res.data);

      if (Array.isArray(res.data)) {
        setComments(res.data);
        setPage(0);
      } else {
        setComments([]);
      }
    } catch (err) {
      console.error("ERROR FETCH COMMENTS:", err);
    }
  };

  // ======================================================
  // FETCH CHART
  // ======================================================
  const fetchChart = async () => {
    if (!place) return alert("Pilih destinasi dulu!");

    try {
      console.log("FETCH CHART CALLED:", place);

      const res = await axios.get(
        `http://127.0.0.1:5000/chart/${place.toLowerCase()}`
      );

      console.log("FROM API CHART:", res.data);

      setChartData([
        { name: "Positif", value: res.data.positif },
        { name: "Negatif", value: res.data.negatif },
        { name: "Netral", value: res.data.netral },
      ]);

      // PASTIKAN KOMENTAR DIPANGGIL SESUDAH CHART
      await fetchComments();

    } catch (err) {
      console.error("ERROR FETCH CHART:", err);
      alert("Gagal load chart");
    }
  };

  // ======================================================
  // UI
  // ======================================================
  return (
    <div className="analysis-page">
      <Navbar hideButton={true} />

      <div className="container text-center analysis-wrap">

        <h2 className="analysis-title mt-4">
          Analisis Sentimen Per Tempat Wisata
        </h2>
        <p className="analysis-subtitle">
          Grafik dan komentar wisatawan berdasarkan lokasi.
        </p>

        {/* SELECT + BUTTON */}
        <div className="analysis-card mt-4" style={{ maxWidth: "650px", margin: "0 auto" }}>
          <div className="d-flex justify-content-center align-items-center gap-4 flex-wrap">

            <select
              className="analysis-input"
              style={{
                height: "55px",
                width: "300px",
                borderRadius: "15px",
                paddingLeft: "15px",
                fontSize: "16px",
              }}
              value={place}
              onChange={(e) => setPlace(e.target.value)}
            >
              <option value="">— Pilih Tempat Wisata —</option>
              {places.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>

            <button
            onClick={() => {
              console.log("TOMBOL DIKLIK!");
              fetchChart();
            }}
            className="btn btn-custom"
            >
              Tampilkan Grafik
              </button>


          </div>
        </div>

        {/* BAR CHART */}
        {chartData && (
          <div
            className="mt-5"
            style={{
              maxWidth: "900px",
              margin: "0 auto",
              padding: "20px",
            }}
          >
            <h4 className="text-white mb-4">Bar Chart</h4>

            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="#ffffff" />
                <YAxis stroke="#ffffff" />
                <Tooltip
                  contentStyle={{
                    background: "#1d1f33",
                    borderRadius: "10px",
                    border: "none",
                  }}
                  itemStyle={{ color: "#ffffff" }}
                />
                <Bar dataKey="value" radius={[12, 12, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[entry.name]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* TABLE COMMENTS */}
        {Array.isArray(comments) && comments.length > 0 && (
          <div
            className="comment-table mt-5 mb-5"
            style={{
              maxWidth: "1100px",
              margin: "0 auto",
              padding: "30px",
              background: "rgba(255,255,255,0.05)",
              borderRadius: "20px",
              backdropFilter: "blur(8px)",
            }}
          >
            <h3 className="text-center text-white mb-4 fw-bold">
              Daftar Komentar Pengunjung
            </h3>

            {/* HEADER */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 150px",
                padding: "12px 20px",
                color: "#fff",
                fontWeight: "600",
                borderBottom: "2px solid rgba(255,255,255,0.2)",
              }}
            >
              <div>Komentar Asli</div>
              <div>Komentar Cleaned</div>
              <div>Sentimen</div>
            </div>

            {/* ROWS */}
            {comments.slice(page * 10, page * 10 + 10).map((row, idx) => (
              <div
                key={idx}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 150px",
                  padding: "12px 20px",
                  borderBottom: "1px solid rgba(255,255,255,0.1)",
                  color: "#e5e7eb",
                }}
              >
                <div>{row.raw}</div>
                <div>{row.clean}</div>

                <div>
                  <span
                    style={{
                      padding: "6px 12px",
                      borderRadius: "12px",
                      background:
                        row.sentiment === "positif"
                          ? "#2ECC71"
                          : row.sentiment === "negatif"
                          ? "#E74C3C"
                          : "#F1C40F",
                      color: "#fff",
                      textTransform: "capitalize",
                    }}
                  >
                    {row.sentiment}
                  </span>
                </div>
              </div>
            ))}

            {/* PAGINATION */}
            <div className="d-flex justify-content-between mt-4">
              <button
                disabled={page === 0}
                className="btn btn-light px-4"
                onClick={() => setPage(page - 1)}
              >
                ⬅ Prev
              </button>

              <button
                disabled={(page + 1) * 10 >= comments.length}
                className="btn btn-light px-4"
                onClick={() => setPage(page + 1)}
              >
                Next ➡
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
