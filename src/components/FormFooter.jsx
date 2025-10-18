import React from "react";
import logo from "../assets/cropped-madina-tech-logo-1-1.png"; // adjust path

export default function FormFooter() {
  return (
    <footer className="max-w-3xl mx-auto bg-white border border-blue-300 rounded-2xl shadow-md mt-2 mb-4">
      <div className="max-w-3xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Logo and Text */}
        <div className="flex items-center gap-3">
          <img src={logo} alt="Madina Tech Logo" className="w-12 h-auto" />
          <div>
            <h2 className="text-lg font-semibold text-gray-800">Madina Tech</h2>
            <p className="text-sm text-blue-600">
              Empowering Future Innovators
            </p>
          </div>
        </div>

        {/* Links / Socials */}
        <div className="flex items-center gap-5 text-sm text-gray-600">
          <a
            href="mailto:erikhoel83@gmail.com"
            className="hover:text-blue-600 transition"
          >
            📧 erikhoel83@gmail.com
          </a>

          <a
            href="https://maps.app.goo.gl/v9YYmzZ4yEZVwqRZ9"
            className="hover:text-blue-600 transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            🌐 Near Abbas Park Ahmed Nagar Pattoki
          </a>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100 mt-3" />

      {/* Bottom text */}
      <div className="text-center py-3 text-sm text-gray-500">
        © {new Date().getFullYear()} Madina Tech — All rights reserved.
      </div>
    </footer>
  );
}
