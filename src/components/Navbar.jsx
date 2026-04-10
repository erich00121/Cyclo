import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import cyclogo from "../assets/cyclogo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Strict Body Lock Fix para sa Mobile
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const navLinks = [
    { name: "Home", path: "#home" },
    { name: "Features", path: "#features" },
    { name: "Process", path: "#process" },
    { name: "About", path: "#about" }, // Siguraduhing tugma sa ID sa App.js
    { name: "Members", path: "#members" },
  ];

  // Custom function para sa smooth scroll lalo na sa mobile
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      setIsOpen(false); // Isara ang menu agad
      
      // Delay nang konti para hayaan ang body lock na mag-unset
      setTimeout(() => {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  return (
    <nav className={`fixed top-0 inset-x-0 z-[100] transition-all duration-300 font-['Inter'] ${
      isScrolled ? "bg-slate-950/90 backdrop-blur-md py-3 shadow-lg" : "bg-transparent py-5 lg:py-6"
    }`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-12 flex items-center justify-between">
        
        {/* LOGO */}
        <Link to="/" onClick={(e) => handleScrollTo(e, "#home")} className="z-[110] transition-transform active:scale-95 shrink-0">
          <img src={cyclogo} alt="Cyclo Logo" className="h-8 sm:h-9 md:h-10 w-auto object-contain" />
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8 lg:gap-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              onClick={(e) => handleScrollTo(e, link.path)}
              className="text-[10px] lg:text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 hover:text-blue-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>


        <div className="hidden md:block">
          <Link to="/join">
            <button className="">
            </button>
          </Link>
        </div>

        {/* MOBILE HAMBURGER */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden z-[110] p-2 focus:outline-none">
          <div className="flex flex-col gap-1.5 items-end">
            <div className={`h-[2px] bg-white transition-all ${isOpen ? "w-6 rotate-45 translate-y-2" : "w-6"}`}></div>
            <div className={`h-[2px] bg-white transition-all ${isOpen ? "opacity-0" : "w-4"}`}></div>
            <div className={`h-[2px] bg-white transition-all ${isOpen ? "w-6 -rotate-45 -translate-y-[8px]" : "w-5"}`}></div>
          </div>
        </button>
      </div>

      {/* MOBILE MENU MODAL */}
      <div className={`fixed inset-0 w-full h-screen bg-slate-950 z-[105] md:hidden transition-all duration-500 flex flex-col items-center justify-center ${
        isOpen ? "translate-y-0 opacity-100 visible" : "-translate-y-full opacity-0 invisible"
      }`}>
        <div className="flex flex-col items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              onClick={(e) => handleScrollTo(e, link.path)} // Eto ang kailangan para gumana sa mobile
              className="text-2xl font-light tracking-[0.3em] uppercase text-white/70 hover:text-blue-400 transition-all"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;