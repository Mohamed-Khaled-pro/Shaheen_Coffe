import React from 'react';
import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer className="bg-amber-100 text-amber-900 ">
        {/* Logo + Social */}

        <div className="flex justify-center items-center md:items-start">
          <img src="/assets/ShaheenLogo.png" className="w-48 max-sm:w-24 h-auto  cursor-pointer" alt="Shaheen Logo" />
         
        </div>
      <div className="max-w-7xl mx-auto  px-4 grid grid-cols-2 md:grid-cols-2 gap-1">

      
      </div>

      {/* Copyright */}
      <div className="flex justify-center flex-col text-center text-sm text-amber-800 max-sm:mt-2 ">
         <div className="flex justify-center mb-2 gap-6 text-3xl max-sm:text-xl">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <i className="fab fa-facebook hover:text-amber-700 cursor-pointer"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <i className="fab fa-instagram hover:text-amber-700 cursor-pointer"></i>
            </a>
            <a href="https://wa.me/your-number" target="_blank" rel="noreferrer">
              <i className="fab fa-whatsapp hover:text-amber-700 cursor-pointer"></i>
            </a>
          </div>
        &copy; {new Date().getFullYear()} Loopmind. جميع الحقوق محفوظة
      </div>
    </footer>
  );
}
