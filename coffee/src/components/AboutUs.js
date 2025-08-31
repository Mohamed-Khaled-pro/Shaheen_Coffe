import { motion } from "framer-motion";
import { useState } from "react";
export default function AboutUs() {
  const [isOpen, setIsOpen] = useState(false);
  const handleClick = () => {
    setIsOpen(!isOpen);
    };
  return (
    <section className=" max-sm:bg-amber-100 max-sm:text-amber-900 text-amber-900 py-24 px-4 sm:px-8 lg:px-24 overflow-hidden">

      {/* المحتوى الرئيسي */}
      <div className="max-w-7xl  mx-auto  items-center gap-12">

        {/* النص */}
        <motion.div
          dir="rtl"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="space-y-6"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-amber-100 max-sm: text-amber-900 border-r-4 border-amber-100 max-sm:text-amber-900 pr-4">
            من نحن
          </h2>
          <p className="text-3xl max-sm:text-xl text-white max-sm:text-amber-900 leading-relaxed">
            منذ أكثر من نصف قرن، تأسس <span className="font-bold max-sm:text-amber-900 text-amber-100">بن شاهين</span> ليكون رمزًا للجودة
            والأصالة في عالم القهوة المصرية.
            نختار أفضل حبوب البن من مزارع مختارة بعناية، ونقدمها لك برؤية تمزج بين التراث والإبداع.
          </p>
   
          {
            !isOpen ? (
          <button onClick={handleClick} className="bg-amber-900 text-amber-100 px-6 py-3 rounded-full font-bold hover:bg-amber-100 hover:text-amber-900 transition">
            اعرف المزيد
          </button>
          ):(
              <p className="text-2xl max-sm:text-xl text-white max-sm:text-amber-900 leading-10">
                  تُدار الآن تحت إشراف الجيل الثالث، بقيادة الدكتور أحمد شاهين، ويتم التركيز على الجودة والابتكار في خلطات القهوة المختلفة
                  شهرة عبر عقود تغطي الأذواق المتنوعة من القهوة التركية والإسبريسو حتى القهوة المفلترة 
                  الخط الساخن: 19180، متوفر لجميع المحافظات لتلقي الطلبات والاستفسارات
               </p>
          )
          }
        </motion.div>

    
      </div>
    </section>
  );
}
