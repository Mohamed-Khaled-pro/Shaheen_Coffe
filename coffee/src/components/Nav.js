import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Nav({cart}) {
  const [open, setOpen] = useState(false);
  const [Toggle, setToggle] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setToggle(window.innerWidth < 640);
      setOpen(window.innerWidth > 640)

    };

    handleResize(); // شغّله أول ما الصفحة تفتح
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // هل نظهر اللينكات؟
  // const showLinks = !Toggle || open; 

  return (
    <nav className="bg-amber-100 text-amber-900 w-full z-50 ">
      <div className="max-w-7xl mx-auto px-2 flex justify-between items-center ">
        {/* لوجو */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          whileHover={{ scale: 1.05, rotate: 2 }}
          className="text-2xl font-bold"
        >
          <Link to="/">
          
          <img
            src="/assets/ShaheenLogo.png"
            alt="logo"
            className="w-44 h-28"
          />
          </Link>
        </motion.div>

        {/* سيرش */}
        <div className="flex-1 mx-5 mt-4 relative flex justify-center">
          <input
            type="text"
            placeholder="Search..."
            className="w-full max-sm:hidden px-4 py-3 rounded-full bg-amber-900 text-amber-100 placeholder:text-amber-100 focus:outline-1"
          />
          <i className="fa-solid fa-magnifying-glass absolute top-4 right-5 text-amber-100"></i>
        </div>

        {/* أيقونات المستخدم + البار */}
        <div className="flex space-x-8 mt-3 mr-5 ml-5">
          <Link
          to='/cart'
            initial={{ scale: 0.8, opacity: 0, y: -40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            whileHover={{ scale: 1.3, color: "#D97706" }}
            className="text-2xl hover:text-amber-600 transition ease-out duration-500"
          >
            <i className="fa-solid fa-bag-shopping"></i>
          </Link>
          <Link
          to='/profile'
            initial={{ scale: 0.8, opacity: 0, y: -40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            whileHover={{ scale: 1.3, color: "#D97706" }}
            className="text-2xl hover:text-amber-600 transition ease-out duration-500"
          >
            <i className="fa-solid fa-user"></i>
          </Link>

        
          {/* زر القائمة يظهر فقط على الموبايل */}
          {Toggle && (
            <motion.a
              onClick={() => setOpen((state) => !state)}
              initial={{ scale: 0.8, opacity: 0, y: -40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              whileHover={{ scale: 1.3, color: "#D97706" }}
              className="text-2xl hover:text-amber-600 transition ease-out duration-500"
            >
              <i className="fa-solid fa-bars"></i>
            </motion.a>
          )}
        </div>
      </div>
      {open && (
        <div
          dir="rtl"
          className="bg-amber-100 border-t border-amber-900 text-nowrap p-3 transition ease-out duration-700"
        >
          <div className="max-w-7xl mx-auto px-4  flex justify-center gap-3 font-bold text-xl max-sm:flex-col py-1 max-sm:space-y-3 space-x-6">
            {[
              { name: "الرئيسيه", delay: 0.4 , path:"/" },
              { name: "من نحن", delay: 0.8  ,path : '/about'},
              { name:"عناوين الفروع" , delay: 1.3 , path:'/locations'},
              { name:"اتصل بنا" , delay: 1.7 , path:'/contact' },
              { name:" الأسئله الشائعه " , delay: 1.7 , path:'/faq' },
            ].map((item, index) => (
              <Link
                key={index}
                initial={{ scale: 0.8, x: -100, rotate: 10, opacity: 0 }}
                whileInView={{ x: 0, rotate: 0, opacity: 1, scale: 1 }}
                transition={{ duration: item.delay, ease: "easeOut" }}
                whileHover={{ scale: 1.15, color: "#D97706" }}
                to={item.path}
                className="hover:text-amber-600 transition ease-out duration-500 me-5"
              >
                {item.name}
              </Link>
            ))}
          {Toggle &&(
             <div dir="ltr" className="flex-1 mx-5  relative">
          <motion.input
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            
            type="text"
            placeholder="Search..."
            className="w-full  px-4 py-3 rounded-full bg-amber-900 text-amber-100 placeholder:text-amber-100 focus:outline-none"
          />
          <i className="fa-solid fa-magnifying-glass absolute top-4 right-5 text-amber-100"></i>
        </div>
          )}
          </div>
        </div>
      )}
    </nav>
  );
}
