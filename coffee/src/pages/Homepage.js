// Homepage.js
import Herosce from '../components/Herosce';
import Nav from '../components/Nav';
import CoffeeProducts from '../components/CoffeeProducts';
import AboutUs from '../components/AboutUs';
import LocationsSection from '../components/Loactions';
import { createContext } from 'react';
import Contactus from '../components/Contactus';
import Footer from '../components/Footer';

export const Data = createContext();

const products = [
  {
    id: 1,
    name: "بن يمني عربي ساده",
    price: "400 جنيه",
    image: "/assets/1.jpg",
    quantity: 0
  },
  {
    id: 2,
    name: "بن يمني عربي محوج",
    price: "445 جنيه",
    image: "/assets/2jpg.jpg",
    quantity: 0
  },
  {
    id: 3,
    name: "هرر عربي محوج",
    price: "341 جنيه",
    image: "/assets/3.jpg",
    quantity: 0
  },
  {
    id: 4,
    name: "هرر عربي ساده",
    price: "180 جنيه",
    image: "/assets/4.jpg",
    quantity: 0
  },
  {
    id: 5,
    name: "إسبريسو كريما",
    price: "180 جنيه",
    image: "/assets/5.jpg",
    quantity: 0
  },
  {
    id: 6,
    name: "إسبريسو مايلد",
    price: "240 جنيه",
    image: "/assets/5.jpg",
    quantity: 0
  },
  {
    id: 7,
    name: "إسبريسو أروما",
    price: "180 جنيه",
    image: "/assets/5.jpg",
    quantity: 0
  },
  {
    id: 8,
    name: "إسبريسو كلاسيك",
    price: "180 جنيه",
    image: "/assets/5.jpg",
    quantity: 0
  },
  {
    id: 9,
    name: "ميلانج محوج",
    price: "238 جنيه",
    image: "/assets/6.jpg",
    quantity: 0
  },
  {
    id: 10,
    name: "ميلانج ساده",
    price: "200 جنيه",
    image: "/assets/7.jpg",
    quantity: 0
  },
  {
    id: 11,
    name: "جراند محوج",
    price: "252 جنيه",
    image: "/assets/8.jpg",
    quantity: 0
  },
  {
    id: 12,
    name: "جراند ساده",
    price: "215 جنيه",
    image: "/assets/9.jpg",
    quantity: 0
  },
  {
    id: 13,
    name: "كولمبي كابسولات اسبرسو",
    price: "250 جنيه",
    image: "/assets/10.jpg",
    quantity: 0
  },
  {
    id: 14,
    name: "جواتيمالا كابسولات اسبرسو",
    price: "250 جنيه",
    image: "/assets/11.jpg",
    quantity: 0
  },
  {
    id: 15,
    name: "هرار كابسولات اسبرسو",
    price: "250 جنيه",
    image: "/assets/12.jpg",
    quantity: 0
  },
  {
    id: 16,
    name: "سوماطره كابسولات اسبرسو",
    price: "250 جنيه",
    image: "/assets/13.jpg",
    quantity: 0
  },
  {
    id: 17,
    name: "فلتر كلاسيك",
    price: "280 جنيه",
    image: "/assets/14.jpg",
    quantity: 0
  },
  {
    id: 18,
    name: "  فلتر كولومبيا",
    price: "205 جنيه",
    image: "/assets/14.jpg",
    quantity: 0
  },
  {
    id: 19,
    name: " كينيا سبيشيالتي",
    price: "280 جنيه",
    image: "/assets/14.jpg",
    quantity: 0
  },
  {
    id: 20,
    name: "  بنما سبيشيالتي",
    price: "280 جنيه",
    image: "/assets/14.jpg",
    quantity: 0
  }
];


export default function Homepage({ cart, setCart }) {
  return (
    <Data.Provider value={products}>
      <Nav  cart={cart}/>
      <Herosce />
      <CoffeeProducts setCart={setCart} />
      <AboutUs />
      <LocationsSection />
      <Contactus />
      <Footer />
    </Data.Provider>
  );
}
