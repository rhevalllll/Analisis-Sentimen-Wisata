import { Routes, Route } from "react-router-dom";
import { motion } from "framer-motion";


import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Destinasi from "./components/Destinasi";
import Tentang from "./components/Tentang";
import Footer from "./components/Footer";
import Analysis from "./components/Analysis";
import DetailDestinasi from "./components/detail_destinasi";
import AnalysisChart from "./components/AnalysisChart";


export default function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <Navbar />
              <Hero />
              <Destinasi />
              <Tentang />
              <Footer />
            </motion.div>
          }
        />

        <Route path="/destinasi/:id" element={<DetailDestinasi />} />
        <Route path="/analysis" element={<Analysis />} />
        <Route path="/analysis-chart" element={<AnalysisChart />} />
      </Routes>
    </>
  );
}
