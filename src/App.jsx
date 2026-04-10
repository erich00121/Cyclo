import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Process from "./components/Process";
import ContactProfile from "./components/ContactProfile";
import Objectives from "./components/Objectives";
import bottlesBg from "./assets/bottles-bg.jpg";

const App = () => {
  return (
    // Nagdagdag ako ng 'scroll-smooth' sa main div para maganda ang pag-scroll
    <div className="relative min-h-screen w-full font-['Inter'] antialiased selection:bg-[#a3e635] selection:text-slate-900 bg-slate-900 scroll-smooth">
      
      {/* --- FIXED GLOBAL BACKGROUND --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{ backgroundImage: `url(${bottlesBg})` }}
        ></div>
        <div className="absolute inset-0 bg-[#1e40af]/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-slate-900"></div>
      </div>

      {/* --- CONTENT LAYER --- */}
      <div className="relative z-10">
        <Navbar />

        {/* Nagdagdag ng scroll-mt (scroll-margin-top) para hindi dikit sa top ang section pag-click */}
        <main className="[&>div]:scroll-mt-20"> 
          <div id="home">
            <Hero />
          </div>

          <div id="features">
            <Features />
          </div>
          
          <div id="process">
            <Process />
          </div>

           <div id="about">
            <Objectives />
          </div>
          
          <div id="members">
            <ContactProfile />
          </div>

        </main>
      </div>
    </div>
  );
};

export default App;