import React, { useState, useEffect } from 'react';
import { Leaf, Menu, X } from 'lucide-react';
import { Link }
from "react-router-dom";
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

const navLinks = [

  {
    name: "Home",
    path: "/"
  },

  {
    name: "Predict",
    path: "/predict"
  },

  {
    name: "History",
    path: "/history"
  },

  {
    name: "Blogs",
    path: "/blogs"
  },

  {
    name: "Events",
    path: "/events"
  },

  {
    name: "Dashboard",
    path: "/dashboard"
  }
];
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-xl border-b border-white/10">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/50">
            <Leaf className="text-emerald-400 w-6 h-6" />
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">Green<span className="text-emerald-400">Gauge</span></span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">

  {navLinks.map((link) => (

    <li key={link.name}>

      <Link
        to={link.path}
        className="text-slate-300 hover:text-emerald-400 font-medium transition-colors"
      >

        {link.name}

      </Link>

    </li>
  ))}

</ul>

          <Link
  to="/login"
  className="border border-emerald-400 text-emerald-400 px-6 py-3 rounded-2xl hover:bg-emerald-500 hover:text-black transition-all"
>

  Login

</Link>

        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-slate-200" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden glass absolute top-full left-0 right-0 border-t border-white/10 p-6 animate-fade-in">
          <ul className="flex flex-col gap-4">

  {navLinks.map((link) => (

    <li key={link.name}>

      <Link
        to={link.path}
        onClick={() => setMobileMenuOpen(false)}
        className="block text-slate-300 hover:text-emerald-400 font-medium text-lg"
      >

        {link.name}

      </Link>

    </li>
  ))}

            <li>

  <Link
    to="/login"
    onClick={() => setMobileMenuOpen(false)}
    className="block text-center w-full mt-4 px-5 py-3 rounded-xl border border-emerald-500/50 text-emerald-400 font-medium hover:bg-emerald-500/10 transition-all"
  >

    Login

  </Link>

</li>

          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
