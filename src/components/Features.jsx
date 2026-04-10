import React from "react";
import {
  Cpu,
  Zap,
  Trash2,
  Activity,
} from "lucide-react";
import mobile from "../assets/mobile.jpg";
import dashboardImg from "../assets/desktop.png";
import tabletImg from "../assets/tablet.png";

const features = [
  {
    title: "Object Identification",
    desc: "Smart Material Recognition: Instantly distinguishing PET bottles from non-plastic objects.",
    icon: <Cpu size={28} strokeWidth={2} />, // Mas malaki at mas makapal
    color: "text-blue-500", // Mas solid na Blue
    glow: "group-hover:shadow-blue-500/40",
  },
  {
    title: "Instant Rewards",
    desc: "Recycle, Print, Redeem: Get instant receipts to claim rewards at the Redeem Area.",
    icon: <Zap size={28} strokeWidth={2} />,
    color: "text-[#a3e635]",
    glow: "group-hover:shadow-[#a3e635]/40",
  },
  {
    title: "Capacity Alert",
    desc: "Real-time tracking of collection bins to optimize waste disposal schedules.",
    icon: <Trash2 size={28} strokeWidth={2} />,
    color: "text-orange-500", // Mas kitang kulay kaysa sa Amber
    glow: "group-hover:shadow-orange-500/40",
  },
  {
    title: "Local Monitoring",
    desc: "Direct administrative access to live bottle counts and hardware machine status.",
    icon: <Activity size={28} strokeWidth={2} />,
    color: "text-sky-500",
    glow: "group-hover:shadow-sky-500/40",
  },
];

const Features = () => {
  return (
    <section className="relative z-10 py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto font-['Inter']">
      
      {/* --- HEADER --- */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 md:gap-12 mb-20 md:mb-32">
        <div className="space-y-4 md:space-y-6">
          <h2 className="text-white font-bold text-7xl sm:text-5xl md:text-9xl lg:text-8xl tracking-[-0.05em] leading-[0.9] md:leading-[0.85]">
            Smart <br />System<br />
            <span className="text-white/10 italic"></span> {/* Binago ko to since wala kayong cloud */}
          </h2>
        </div>
        <p className="text-white/40 max-w-full lg:max-w-[320px] text-sm md:text-base font-normal leading-relaxed border-l border-[#a3e635]/30 pl-6">
          Easily track your machine's activity through your local network. See every bottle counted on your dashboard the moment it's dropped.
        </p>
      </div>

      {/* --- DEVICE SHOWCASE --- */}
      <div className="relative mb-24 md:mb-40 grid grid-cols-12 gap-6 md:gap-8 items-center">
        {/* Main Monitor */}
        <div className="col-span-12 lg:col-span-8 group">
          <div className="relative rounded-2xl border border-white/10 bg-white/5 p-2 md:p-3 backdrop-blur-xl transition-all duration-700 group-hover:border-[#a3e635]/30 group-hover:bg-white/[0.08] shadow-[0_0_50px_-12px_rgba(30,64,175,0.3)]">
            <div className="flex items-center gap-1.5 mb-3 px-2">
              <div className="w-2 h-2 rounded-full bg-red-500/40"></div>
              <div className="w-2 h-2 rounded-full bg-yellow-500/40"></div>
              <div className="w-2 h-2 rounded-full bg-green-500/40"></div>
            </div>
            <div className="aspect-video bg-slate-950/50 rounded-xl overflow-hidden border border-white/5 relative">
              <img src={dashboardImg} alt="Dashboard" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
            </div>
          </div>
        </div>

        {/* Tablet & Mobile */}
        <div className="col-span-12 lg:col-span-4 flex flex-row lg:flex-col gap-6 md:gap-8 items-end justify-center lg:items-center">
          <div className="flex-[1.5] lg:w-full group relative rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur-xl transition-all duration-700 hover:border-[#a3e635]/20">
            <div className="aspect-[4/3] lg:aspect-[3/4] bg-slate-950/50 rounded-xl overflow-hidden border border-white/5">
              <img src={tabletImg} alt="Tablet" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
          </div>
          <div className="flex-1 lg:w-44 group relative rounded-[2rem] border border-white/10 bg-white/5 p-1.5 backdrop-blur-xl transition-all duration-700 hover:border-blue-400/30">
            <div className="aspect-[9/19] bg-slate-950/50 rounded-[1.8rem] overflow-hidden border border-white/5">
              <img src={mobile} alt="Mobile" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
          </div>
        </div>
      </div>

      {/* --- FEATURES GRID --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/5">
        {features.map((f, i) => (
          <div
            key={i}
            className={`group relative p-10 border-b border-white/5 transition-all duration-700 hover:bg-white/[0.03] flex flex-col justify-between min-h-[320px] 
              ${(i + 1) % 2 === 0 ? "sm:border-r-0" : "sm:border-r"} 
              lg:border-b-0 lg:border-r last:border-r-0 ${f.glow} hover:shadow-2xl`}
          >
            <div className="space-y-8 relative z-10">
              {/* ICON AREA: Dinagdagan ko ng brightness sa hover */}
              <div className={`${f.color} transition-all duration-500 group-hover:scale-110 group-hover:-translate-y-2 group-hover:brightness-125`}>
                {f.icon}
              </div>
              <div className="space-y-4">
                <h3 className="text-white font-bold text-lg tracking-tight uppercase group-hover:text-[#a3e635] transition-colors duration-500">
                  {f.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed font-light group-hover:text-white/80 transition-colors duration-500">
                  {f.desc}
                </p>
              </div>
            </div>
            
            <div className="relative h-px w-10 bg-white/10 overflow-hidden mt-8">
              <div className="absolute inset-0 bg-[#a3e635] -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-in-out"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;