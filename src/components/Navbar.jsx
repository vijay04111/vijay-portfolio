import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaSun, FaMoon, FaBars, FaTimes } from 'react-icons/fa';

const links = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' }
];

const Navbar = ({ theme, setTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed top-0 z-50 w-full blur-lg bg-white/10 backdrop-blur-lg border-b border-white/20"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8">
        <a href="#home" className="text-xl font-bold tracking-wider text-green-100">
          Nature Portfolio
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="text-slate-100 hover:text-emerald-300 transition">
              {link.label}
            </a>
          ))}
          <button onClick={toggleTheme} className="rounded-md bg-white/10 p-2 text-lg text-slate-100 hover:bg-white/20">
            {theme === 'light' ? <FaMoon /> : <FaSun />}
          </button>
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-slate-100 text-xl">
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
      {menuOpen && (
        <div className="border-top border-white/20 md:hidden bg-white/10 backdrop-blur-lg">
          <div className="flex flex-col gap-3 px-4 py-4">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className="text-slate-100 hover:text-emerald-300 transition"
              >
                {link.label}
              </a>
            ))}
            <button onClick={toggleTheme} className="rounded-md bg-white/20 px-3 py-2 text-slate-100">
              {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </button>
          </div>
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;
