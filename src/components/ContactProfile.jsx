import React from "react";

// Team Assets
import dev1 from "../assets/dev1.jpg";
import dev2 from "../assets/dev2.jpg";
import dev3 from "../assets/dev3.png";
import dev4 from "../assets/dev4.jpg";
import dev5 from "../assets/dev5.jpg";

/**
 * ContactProfile Component
 * Style: Ultra-Minimalist / Agency-Grade
 * Layout: Horizontal Uniform Grid
 */
const ContactProfile = () => {
  const teamMembers = [
    { id: 1, img: dev1, name: "Rian", role: "Networking " },
    { id: 2, img: dev2, name: "Erich", role: "Web-dev "},
    { id: 3, img: dev3, name: "Jio", role: "Networking " },
    { id: 4, img: dev4, name: "Jane", role: "Networking " },
    { id: 5, img: dev5, name: "Jewel", role: "Web-dev " },
  ];

  return (
    <section className="relative w-full bg-transparent py-20 md:py-32 px-6 overflow-hidden font-['Inter'] selection:bg-[#a3e635] selection:text-black">
      
      {/* --- MINIMAL HEADER --- */}
      <div className="max-w-7xl mx-auto mb-16 md:mb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-white font-black text-5xl md:text-7xl tracking-[0.02em] leading-none uppercase">
              Developers
            </h2>
            <div className="flex items-center gap-2">
              <div className="h-px w-8 bg-[#a3e635]"></div>
              <p className="text-[#a3e635] font-mono text-[10px] uppercase tracking-[0.5em]">Cyclo Team</p>
            </div>
          </div>
          <p className="text-white/30 text-[11px] md:text-xs max-w-[280px] leading-relaxed uppercase tracking-wider font-medium">
            Powered by a collaboration of Networking and Web Dev students. Five minds working together to bring the CYCLO project to life in Aparri.
          </p>
        </div>
      </div>

      {/* --- UNIFORM HORIZONTAL GRID --- */}
      {/* Desktop: 5 columns (Horizontal)
          Tablet: 3 columns
          Mobile: 2 columns 
      */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 lg:gap-5">
          {teamMembers.map((member) => (
            <div 
              key={member.id} 
              className="group relative flex flex-col bg-white/[0.02] border border-white/5 rounded-2xl p-3 md:p-4 transition-all duration-500 hover:bg-white/[0.05] hover:border-[#a3e635]/20 hover:-translate-y-1 shadow-2xl"
            >
              {/* Image Container - Square & Small */}
              <div className="relative aspect-square w-full rounded-xl overflow-hidden mb-4 bg-slate-900 ring-1 ring-white/5 shadow-inner">
                <img 
                  src={member.img} 
                  alt={member.name}
                  className="w-full h-[140px] lg:h-[220px] md:h-[240px] object-cover  transition-all duration-700 ease-out"
                  onError={(e) => { e.target.src = "https://via.placeholder.com/300/1e293b/a3e635?text=DEV"; }}
                />
                
                {/* Subtle Scanline Overlay */}
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,rgba(163,230,53,0.05),transparent)] opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              {/* Text Meta */}
              <div className="space-y-1">
                <h3 className="text-white font-bold text-sm md:text-base tracking-tight truncate group-hover:text-[#a3e635] transition-colors">
                  {member.name}
                </h3>
                <div className="flex items-center gap-2">
                   <p className="text-white/30 text-[9px] md:text-[10px] uppercase font-bold tracking-widest leading-none">
                     {member.role}
                   </p>
                </div>
              </div>

              {/* Bottom Animated Bar */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#a3e635] group-hover:w-full transition-all duration-500 rounded-b-2xl opacity-50"></div>
            </div>
          ))}
        </div>
      </div>

      {/* --- PROFESSIONAL CTA FOOTER --- */}
      <div className="max-w-7xl mx-auto mt-24 md:mt-40 border-t border-white/5 pt-12 md:pt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
          
          <div className="space-y-6">
            <h4 className="text-white/10 text-[10px] uppercase font-black tracking-[0.8em]">Let's Connect</h4>
            <a 
              href="mailto:hello@erichjohn.dev" 
              className="group relative inline-block text-3xl md:text-3xl font-bold text-white tracking-tighter"
            >
              www.cyclo.com
              <span className="absolute bottom-0 left-0 w-full h-px bg-white/10 origin-right scale-x-0 group-hover:scale-x-100 group-hover:origin-left transition-transform duration-500"></span>
            </a>
          </div>

          <div className="flex flex-col md:items-end space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-white/20 text-[9px] font-mono tracking-widest uppercase">Location:</span>
              <span className="text-white/60 text-[10px] font-bold uppercase tracking-widest">Aparri, Cagayan, PH</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-white/20 text-[9px] font-mono tracking-widest uppercase">Availability:</span>
              <div className="flex items-center gap-2">
                <span className="text-[#a3e635] text-[10px] font-bold uppercase tracking-widest">Open for Projects</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* --- BACKGROUND DECOR (Optional) --- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#a3e635]/5 blur-[120px] rounded-full pointer-events-none opacity-20"></div>
    </section>
  );
};

export default ContactProfile;