import { useState } from "react";
import { motion } from "framer-motion";
import { useContext } from "react";
import { Data } from "../pages/Homepage";
import {  toast } from 'react-toastify';

export default function CoffeeProducts({setCart}) {
  const [showAll, setShowAll] = useState(false);
  const products = useContext(Data)
  const visibleProducts = showAll ? products : products.slice(0, 8);



const handleClick = (productAdded) => {
toast.success(" تمت اضافة المنتج الي السله  ", {
  style: { 
    background: "#FEF3C7", // amber-600
    color: "#78350F",
  },
});
setCart((prev) => {
  const existingProduct = prev.find((item) => item.id === productAdded.id);

  if (existingProduct) {
    return prev.map((item) =>
      item.id === productAdded.id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
  } else {
    return [...prev, { ...productAdded, quantity: 1 }];
  }
});
};

  return (
    <div dir="rtl" className="bg-amber-950 py-20 px-4 md:px-20 text-white z-50 " id="shop">
      <div className="flex justify-center">
      <h2 className="text-4xl max-sm:text-3xl max-sm:border-b-2 font-bold text-center mb-16 text-amber-100 tracking-widest inline-block border-b-4 border-amber-100 p-2">
        عروض القهوة المميزة
      </h2>
      </div>

      <div id="showless" className=" grid grid-cols-1 max-sm:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-10  max-sm:gap-4  ">
        {visibleProducts.map((product) => (
          <motion.div
            key={product.id}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.4 }}
            className="relative rounded-2xl overflow-hidden group shadow-xl "
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-80 p  group-hover:scale-105 transition duration-500 max-sm:h-52"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10"></div>

            <div className="absolute bottom-4 right-3 z-20 text-right">
              <h3 className="text-2xl font-bold text-amber-100 drop-shadow-sm max-sm:text-lg">
                {product.name}
              </h3>
              <p className="text-md text-white mt-1">{product.price}</p>
              <button 
              onClick={ () => handleClick(product)}
              className="mt-2 px-4 py-2 text-md max-sm:text-sm sm:text-md bg-amber-100 text-amber-950 hover:bg-amber-900 hover:text-amber-100 rounded-full font-semibold transition duration-300 shadow">
                أضف للسلة
              </button>
            </div>
          </motion.div>
        ))}
      </div>
         
      {products.length > 8 && (
        <div className="flex justify-center mt-8">
          <a
          href="#showless"
            onClick={() => setShowAll((prev) => !prev)}
            className="bg-amber-900 text-amber-100 cursor-pointer hover:bg-amber-100 hover:text-amber-900 px-8 py-2 rounded-full text-lg font-bold transition duration-300"
          >
            {showAll ? "عرض أقل" : "عرض المزيد"}
          </a>
        </div>
      )}
    </div>
  );
}
