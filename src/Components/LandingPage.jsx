import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import { motion } from 'framer-motion';
import GradientText from "./GradientText";
import ScrollReveal from "./ScrollReveal";
import GlassCard from "./GlassCard";
import ShopByCategory from "./ShopByCategory";
import FlowerScene from "./FlowerScene";
import Offers from "./Offers";
import Header from "./Header";
import Hero from "./Hero";
import PopularFlavors from "./PopularFlavors";
import RawFlavorBanner from "./RawFlavorBanner";
import RawFlavor from "./RawFlavor";
import ZigzagHoney from "./ZigzagHoney";
import ExoticFlavor from "./ExoticFlavor";
import Memories from "./Memories";
import ColdCreamy from "./ColdCreamy";

export default function LandingPage() {
const toys = [
  {
    id: 1,
    name: "Chocolate Truffle Cake",
    description: "Rich chocolate layers topped with silky ganache",
    color: "from-amber-200 to-orange-300",
    delay: 0,
  },
  {
    id: 2,
    name: "Butter Cookies",
    description: "Crispy, buttery and freshly baked",
    color: "from-yellow-200 to-amber-300",
    delay: 0.1,
  },
  {
    id: 3,
    name: "Red Velvet Cake",
    description: "Classic red velvet with cream cheese frosting",
    color: "from-red-200 to-pink-300",
    delay: 0.2,
  },
  {
    id: 4,
    name: "Brownies",
    description: "Fudgy brownies loaded with chocolate chunks",
    color: "from-stone-300 to-amber-500",
    delay: 0.3,
  },
];
  const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};
  const MotionLink = motion(Link);
    return (
      <>
     
       <main className="min-h-screen overflow-x-hidden">
        <Hero/>
        <PopularFlavors/>
        {/* <RawFlavorBanner/> */}
        <RawFlavor/>
        <ZigzagHoney/>
        <ExoticFlavor/>
        <Memories/>
        <ColdCreamy/>
        {/* <Navbar /> */}
     
             {/* Hero Section */}
      {/* <section className="min-h-screen flex items-center justify-center pt-20 px-4">
        <motion.div
          className="max-w-5xl mx-auto text-center space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
             <motion.div variants={itemVariants}>
            <h1 className="text-6xl md:text-7xl font-bold leading-relaxed text-balance">
              Welcome to <GradientText animate={true}  className="inline-block pb-3">Bakenzo</GradientText>
            </h1>
          </motion.div>


          <motion.div variants={itemVariants}>
            <p className="text-xl md:text-2xl text-foreground/70 max-w-3xl mx-auto">
  Freshly baked cakes, cookies, brownies, cupcakes, and sweet treats crafted with love for every celebration.
</p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex gap-4 justify-center flex-wrap"
          >
           <MotionLink
            to="/products"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(74, 144, 255, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            className="glass-md px-8 py-4 text-lg font-semibold bg-gradient-to-r from-blue-400 to-cyan-400 text-white rounded-full inline-block"
            >
            Shop Cakes
            </MotionLink>


                    <MotionLink
                    to="/about"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="glass-md px-8 py-4 text-lg font-semibold text-foreground border-2 border-gray-800 rounded-full inline-block"
                    >
                    Order Custom Cake
                    </MotionLink>



          </motion.div>
        </motion.div>
      </section> */}

 
      {/* <ShopByCategory/> */}

            {/* Featured Products Section */}


            {/* Why Choose Us Section */}


      
      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="glass-lg p-12 rounded-3xl"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              {[
                  { number: "10K+", label: "Happy Customers" },
                  { number: "5000+", label: "Orders Delivered" },
                  { number: "50+", label: "Cake Designs" },
                  { number: "100+", label: "Cookie Varieties" },
                ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-foreground/70">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
            {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/10 mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Bakenzo
              </h3>
              <p className="text-foreground/60">
               Freshly baked happiness for every celebration.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Shop</h4>
              <ul className="space-y-2 text-foreground/60 text-sm">
                <li><Link to="/flavors">Cakes</Link></li>
                <li><Link to="/flavors">Cookies</Link></li>
                <li><Link to="/flavors">Brownies</Link></li>
                 <li><Link to="/flavors">Cupcakes</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Company</h4>
              <ul className="space-y-2 text-foreground/60 text-sm">
                <li><Link to="/flavors">About Us</Link></li>
                <li><Link to="/checkout">Contact</Link></li>
                <li><Link to="/">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Follow</h4>
              <ul className="space-y-2 text-foreground/60 text-sm">
                <li>Instagram</li>
                <li>Facebook</li>
                <li>Twitter</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-foreground/60">
            <p>&copy; 2020 Bakenzo. All rights reserved.</p>
          </div>
        </div>
      </footer>
       </main>
       </>
    );
}