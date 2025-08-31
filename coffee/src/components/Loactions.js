import { motion } from "framer-motion";
import Nav from "./Nav";

const branches = [
  {
    city: "فرع المهندسين",
    address: "21 شارع شهاب، المهندسين، الجيزة",
  },
  {
    city: "فرع مدينة نصر",
    address: "شارع الطيران، أمام بوابة 3 جامعة الأزهر",
  },
  {
    city: "فرع التجمع",
    address: "The Spot Mall، شارع التسعين الجنوبي",
  },
  {
    city: "فرع مصر الجديدة",
    address: "124 شارع النزهة، بجوار نادي الشمس",
  },
  {
    city: "فرع أكتوبر",
    address: "مول العرب، بوابة رقم 2",
  },
  {
    city: "فرع المعادي",
    address: "شارع 9، بجوار محطة مترو المعادي",
  },
];

const LocationsSection = () => {
  return (
    <>
    <section className="bg-amber-950 py-28 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-amber-100 mb-10">
          <i class="fa-solid fa-location-dot"></i> عناوين الفروع
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {branches.map((branch, index) => (
            <motion.div
              key={index}
              
              whileHover={{ scale: 1.05 }}
              className="bg-amber-100 rounded-2xl shadow-md p-6 text-left flex flex-col gap-2"
            >
              <div className="text-amber-900 text-2xl font-semibold flex items-center gap-2">
                <i className="fas fa-map-marker-alt"></i> {branch.city}
              </div>
              <p className="text-amber-900">{branch.address}</p>
              <a
                href={`https://www.google.com/maps/search/${encodeURIComponent(branch.address)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 text-sm text-amber-900 hover:underline"
              >
                عرض على الخريطة →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
};

export default LocationsSection;