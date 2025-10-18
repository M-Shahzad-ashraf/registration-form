import React from "react";
import { motion } from "framer-motion";
import logo from "../assets/cropped-madina-tech-logo-1-1.png"; // adjust path if needed

export default function FormHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-2xl mx-auto bg-white border border-blue-300 rounded-2xl shadow-md mt-6 mb-4 p-5 flex flex-col sm:flex-row items-center justify-center gap-4"
    >
      {/* Logo */}
      <img
        src={logo}
        alt="Madina Tech Logo"
        className="w-20 h-auto object-contain"
      />

      {/* Text */}
      <div className="text-center sm:text-left">
        <h1 className="text-2xl font-bold text-gray-800">Madina Tech</h1>
        <p className="text-blue-600 text-sm font-medium">
          Skills Development Programs
        </p>
      </div>
    </motion.div>
  );
}
