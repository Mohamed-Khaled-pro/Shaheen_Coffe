import React from 'react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <div className="relative w-full h-screen z-40 ">

      {/* الفيديو */}
      <img
        src="/assets/bg.jpg"
        className="absolute inset-0 w-full h-full  object-cover  brightness-[0.6]  contrast-[.9]"
      />

      {/* النص */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="  flex flex-col items-center justify-center h-full text-white text-center px-4"
      >
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-6xl md:text-7xl font-bold mb-4 drop-shadow-lg text-amber-100 tracking-widest"
        >
          بن شاهين
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
          className="text-lg md:text-3xl max-sm:text-xl max-sm:font-bold font-semibold  max-w-2xl drop-shadow-md"
        >
          استمتع بأجود أنواع البن المحوج والطبيعي بطابع عربي أصيل
        </motion.p>

        <motion.a
        href='#shop'
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
         whileHover={{scale:1.1}}
          className="z-30  mt-8 px-6 py-3 text-xl scroll-smooth shadow-sm cursor-pointer shadow-black bg-amber-900 text-amber-100 hover:bg-amber-100 hover:text-amber-900 rounded-full font-semibold"
        >
          اكتشف منتجاتنا
        </motion.a>
      </motion.div>

      {/* ✅ فاصل موجي */}
      <div className="absolute bottom-0 left-0 w-full z-20">
  <svg
    className="w-full h-[200px]"
    viewBox="0 0 1440 320"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fill="#451a03" // bg-amber-950
      d="M0,288 C360,160 1080,400 1440,256 L1440,320 L0,320 Z"
    />
  </svg>
</div>
    </div>
  );
}
