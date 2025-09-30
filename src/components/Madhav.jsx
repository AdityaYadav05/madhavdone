import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function Madhav() {
  const [showSlider, setShowSlider] = useState(false);
  const [index, setIndex] = useState(0);

  const images = [
    "./img1.JPG",
    "./img2.JPG",
    "./img3.JPG",
    "./img4.JPG",
    "./img5.JPG",
  ];
// console.log(images)
// console.log(index)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [showSlider, images.length]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-[#0f2f32]">
      
<button
  onClick={() => setShowSlider(true)}
  className="px-8 py-3 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 text-white font-bold rounded-xl shadow-lg transform transition duration-300 ease-in-out hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-purple-300 hover:animate-pulse"
>
  Click for Photo
</button>

      <AnimatePresence>
        {showSlider && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="relative w-[600px] h-[400px] overflow-hidden rounded-xl shadow-xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={index}
                  src={images[index]}
                  alt="Slide"
                  className="absolute w-full h-full object-contain"
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 1.2 }}
                  onError={(e) => e.target.src = '/vite.svg'} // Fallback if image fails to load
                />
              </AnimatePresence>
            </div>

            <button
              onClick={() => {
                setShowSlider(false);
                
              }}
              className="absolute top-5 right-5 text-white text-2xl font-bold"
            >
              ✖
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Madhav;
