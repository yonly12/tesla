import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 transition-colors duration-500 ${
          scrolled ? "bg-black/80 backdrop-blur-xl" : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {/* Logo */}
        <motion.div
          className="text-white tracking-[0.3em]"
          style={{ fontSize: '0.9rem', fontWeight: 700 }}
          whileHover={{ scale: 1.05 }}
        >
          TESLA
        </motion.div>

        {/* Desktop links */}
        <div className="hidden md:flex gap-8 items-center">
          {["Model S", "Model 3", "Model Y", "Cybertruck", "Energy"].map((item) => (
            <motion.a
              key={item}
              href="#"
              className="text-white/60 hover:text-white transition-colors relative group"
              style={{ fontSize: '0.8rem', letterSpacing: '0.05em' }}
              whileHover={{ y: -2 }}
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300" />
            </motion.a>
          ))}
        </div>

        {/* Menu toggle */}
        <button
          className="md:hidden text-white cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {["Model S", "Model 3", "Model Y", "Cybertruck", "Energy"].map((item, i) => (
              <motion.a
                key={item}
                href="#"
                className="text-white"
                style={{ fontSize: '1.5rem', fontWeight: 300, letterSpacing: '0.1em' }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
