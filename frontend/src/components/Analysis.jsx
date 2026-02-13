import { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import logo from "../assets/logo.png";
import Footer from "./Footer";

const Analysis = () => {
  const [inputText, setInputText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCheckSentiment = async () => {
    if (!inputText.trim()) {
      setError("Silakan masukkan teks terlebih dahulu.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await axios.post("http://127.0.0.1:5000/predict", {
        text: inputText,
      });

      setResult(res.data.prediction); 
    } catch (err) {
      setError("Gagal menghubungi server. Pastikan backend berjalan!");
    }

    setLoading(false);
  };

  return (
    <div className="analysis-page">
      <nav className="navbar navbar-expand-lg navbar-dark navbar-custom px-5">
        <a className="navbar-brand d-flex align-items-center gap-2" href="/">
          <img src={logo} width="50" alt="logo" />
        </a>

        <div className="ms-auto d-flex gap-4">
          <a className="nav-link fw-semibold" href="/">Home</a>
          <a className="nav-link fw-semibold" href="#destinasi">Destinasi</a>
          <a className="nav-link fw-semibold" href="#tentang">Tentang</a>
        </div>
      </nav>

      <div className="container text-center mt-5 analysis-wrap">
        <h2 className="fw-bold title">Analisis Sentimen Sekarang</h2>
        <p className="subtitle">
          Masukkan teks ulasan atau komentar untuk mengetahui sentimennya.
        </p>

        <div className="input-box mx-auto">
          <textarea
            className="form-control input-textarea"
            placeholder="Contoh: Pelayanannya sangat ramah..."
            rows="3"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          ></textarea>

          <button className="btn btn-custom mt-3 w-100" onClick={handleCheckSentiment}>
            {loading ? "Memproses..." : "Cek Sentimen Sekarang"}
          </button>
        </div>

        {error && (
          <div className="result-box mt-4 text-danger fw-semibold">
            {error}
          </div>
        )}

        {result && (
          <div className="result-box mt-4">
            <p className="result-text">{result}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Analysis;
