import React, { useState } from "react";
import machine from "../assets/product.png";

import dev1 from "../assets/dev3.png";
import dev2 from "../assets/dev2.jpg";
import dev3 from "../assets/dev1.jpg";
import dev4 from "../assets/dev4.jpg";
import dev5 from "../assets/dev5.jpg";

const developers = [
  { id: 1, name: "Jio", img: dev1, role: "Network Architect" },
  { id: 2, name: "Erich", img: dev2, role: "Lead Dev" },
  { id: 3, name: "Rian", img: dev3, role: "Project Leader" },
  { id: 4, name: "Jane", img: dev4, role: "Project Designer" },
  { id: 5, name: "Jewel", img: dev5, role: "Hardware" },
];

const Hero = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="relative min-h-screen lg:h-[700px] md:h-[1350px] h-[1260px] lg:pb-[270px] w-full flex items-center justify-center pt-5 lg:pt-[160px] md:top-2 pb-12 px-6 md:px-12 overflow-hidden selection:bg-[#a3e635] selection:text-slate-900 bg-transparent">
      {/* --- CONTENT LAYER --- */}
      <div className="relative z-10 max-w-7xl mx-auto w-full top-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* --- LEFT CONTENT (Text) --- */}
          <div className="flex flex-col items-center lg:items-start  text-center lg:text-left space-y-10 lg:pt-24">
            <div className="space-y-0 md:space-y-1">
              <div className="flex items-center gap-2 justify-center lg:justify-start opacity-90">
                <span className="h-[1px] w-5 md:w-8 bg-white/30"></span>
                <span className="text-white text-[9px] md:text-xs font-bold tracking-[0.2em] uppercase ">
                  Innovation in Recycling
                </span>
              </div>

              <div className="h-5"></div>

              <h1 className="font-inter font-black text-white tracking-tighter text-center lg:text-left flex flex-col">
                <span className="text-[12vw] sm:text-6xl md:text-7xl lg:text-8xl leading-[0.75] md:leading-[0.8]">
                  Recycling
                </span>

                <div className="flex items-center gap-2 md:gap-4 justify-center lg:justify-start mt-[-2px] sm:mt-[-5px] md:mt-[-10px]">
                  <span className="text-[2.5vw] sm:text-[10px] md:text-xs bg-[#a3e635] text-slate-900 px-2 py-0.5 md:px-3 md:py-1 rounded-full tracking-widest uppercase font-extrabold border border-white/10 self-center">
                    Made
                  </span>
                  <span className="text-[#a3e635] text-[10vw] sm:text-5xl md:text-6xl lg:text-[80px] leading-[1.1] pt-2">
                    Rewarding
                  </span>
                </div>
              </h1>
            </div>

            <p className="font-inter text-lg text-slate-200 max-w-md leading-relaxed lg:pt-3 font-medium">
              Be part of the solution, not the pollution. Use our smart systems
              to transform your daily recyclables into instant rewards. Simple,
              sustainable, and purely impactful.
            </p>

            <div
              className="relative flex justify-center items-center h-[500px] md:pt-3 lg:hidden md:block "
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div
                className={`absolute z-30 flex transition-all duration-1000 cubic-bezier(0.23, 1, 0.32, 1)
              flex-row bottom-[400px] left-1/2 -translate-x-1/2 mb-12 gap-3
              lg:flex-col lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 
              lg:right-1 lg:left-auto lg:translate-x-0 lg:gap-8 md:top-1 top-1
              `}
              ></div>

              <div
                className={`relative z-10 transition-all duration-700 ${isHovered ? "scale-95 grayscale-[20%]" : "scale-100"}`}
              >
                <div className="absolute inset-0 bg-[#1e40af]/20 blur-[100px] rounded-full scale-110"></div>
                <img
                  src={machine}
                  alt="Cyclo Product"
                  className="w-full h-auto max-w-[400px] lg:hidden lg:max-w-[490px] drop-shadow-[0_40px_60px_rgba(0,0,0,0.4)]"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              {/* GET STARTED -> Papunta sa Process */}
              <a href="#process" className="w-full sm:w-auto">
                <button className="w-full px-10 py-4 bg-[#a3e635] text-slate-900 text-sm font-bold rounded-full shadow-xl hover:scale-105 transition-all duration-300">
                  Get Started
                </button>
              </a>

              {/* ABOUT CYCLO -> Papunta sa Impact/About section */}
              <a href="#about" className="w-full sm:w-auto">
                <button className="w-full px-10 py-4 bg-white/10 text-white text-sm font-bold rounded-full border border-white/20 backdrop-blur-md hover:bg-white/20 transition-all duration-300">
                  About Cyclo
                </button>
              </a>
            </div>
            {/* Developers Stack */}
            <div className="pt-8 flex flex-col items-center lg:items-start gap-3">
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em]">
                Built by CICS Aparri Students
              </p>

              <div className="flex -space-x-3 items-center">
                {developers.map((dev) => (
                  <div
                    key={dev.id}
                    className="group relative w-10 h-10 rounded-full border-2 border-slate-950 bg-slate-800 overflow-hidden transition-all duration-300 hover:scale-110 hover:z-30 shadow-lg"
                  >
                    {/* Tooltip Overlay (Optional pero solid) */}
                    <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />

                    {/* Ang Image - Siguradong Bilog */}
                    <img
                      src={dev.img}
                      alt={dev.name}
                      className="w-full h-full object-cover aspect-square"
                    />

                    {/* Small Tooltip on top */}
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-[8px] text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap border border-white/10">
                      {dev.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* --- RIGHT CONTENT (Image + Dev Pop-up) --- */}
          <div
            className="relative flex justify-center items-center h-[500px] hidden lg:block md:hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* --- DEVELOPER SCATTER ANIMATION --- */}
            <div
              className={`absolute z-30 flex transition-all duration-1000 cubic-bezier(0.23, 1, 0.32, 1)
                flex-row bottom-[400px] left-1/2 -translate-x-1/2 mb-12 gap-3
                lg:flex-row lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 lg:left-1/2 lg:-translate-x-1/2
                ${isHovered ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}`}
            >
              {developers.map((dev, index) => {
                const total = developers.length;
                const mid = (total - 1) / 2;
                const factor = index - mid;

                return (
                  <div
                    key={dev.id}
                    className="flex flex-col items-center lg:pr-[100px] gap-3 lg:absolute"
                    style={{
                      transform: isHovered
                        ? `translate(${factor * 130}px, ${Math.abs(factor) * 30 - 360}px) scale(1)`
                        : `translate(0, 100px) scale(0.5)`,
                      opacity: isHovered ? 1 : 0,
                      transition: "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)",
                      // GINAWANG 0ms PARA SABAY-SABAY
                      transitionDelay: "0ms",
                      width: "150px",
                    }}
                  >
                    <div className="relative w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-full p-[2px] bg-gradient-to-tr from-[#1e40af] to-[#a3e635] shadow-2xl transition-all duration-300">
                      <div className="w-full h-full rounded-full overflow-hidden border-2 border-slate-900 bg-slate-800">
                        <img
                          src={dev.img}
                          alt={dev.name}
                          className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                          onError={(e) => {
                            e.target.src = `https://ui-avatars.com/api/?name=${dev.name}&background=1e40af&color=fff`;
                          }}
                        />
                      </div>
                    </div>
                    <div className="flex flex-col items-center text-center">
                      <h4 className="text-white font-bold text-[10px] md:text-xs lg:text-sm tracking-tighter uppercase whitespace-nowrap">
                        {dev.name}
                      </h4>
                      <p className="text-[#a3e635] text-[8px] md:text-[9px] lg:text-[10px] font-medium tracking-[0.2em] uppercase mt-1 opacity-90">
                        {dev.role}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              className={`relative z-10 transition-all duration-700 ${isHovered ? "scale-95 grayscale-[20%]" : "scale-100"}`}
            >
              <div className="absolute inset-0 bg-[#1e40af]/20 blur-[100px] rounded-full scale-110"></div>
              <img
                src={machine}
                alt="Cyclo Product"
                className="w-full h-auto max-w-[400px] lg:max-w-[570px] lg:pl-[80px] lg:block md:hidden hidden drop-shadow-[0_40px_60px_rgba(0,0,0,0.4)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
