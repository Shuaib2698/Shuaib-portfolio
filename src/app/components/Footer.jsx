import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#050706]/90 text-gray-400">
      <div className="container mx-auto max-w-7xl px-6 py-8 flex flex-col sm:flex-row gap-4 justify-between items-center text-sm">
        <span className="font-semibold text-gray-200">
          Developed by <span className="text-[rgb(var(--primary-color))]">SHAIK SHUAIB AHMED</span>
        </span>
        <p className="text-gray-500">© {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;