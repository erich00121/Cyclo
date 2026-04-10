import React from "react";
import { Package, Scan, Monitor, Receipt, Gift } from "lucide-react";

const steps = [
  {
    title: "Insert Bottle",
    desc: "Drop your empty plastic bottle into the Machine. Strictly no other objects allowed.",
  },
  {
    title: "Scan & Verify",
    desc: "Press the 'Scan' button. The machine identifies the object instantly.",
  },
  {
    title: "Track Live",
    desc: "Monitor your bottle count and points live on the machine's LCD screen.",
  },
  {
    title: "Print Receipt",
    desc: "Print your receipt once finished. This contains your unique point credits.",
  },
  {
    title: "Redeem Rewards",
    desc: "Use your receipt points to claim rewards at the facilitation booth or save them for bigger prizes!",
  },
];

const Process = () => {
  return (
    <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto font-['Inter']">
      
      <div className="mb-32 text-center flex flex-col items-center">
        <span className="text-[#a3e635] text-[10px] font-bold tracking-[0.5em] uppercase mb-6">
          The Workflow
        </span>
        <h2 className="text-white font-extralight text-5xl md:text-8xl tracking-[0.1em] uppercase leading-none">
          Simple <span className="font-black text-white/10 ">Process</span>
        </h2>
        <div className="h-px w-24 bg-[#a3e635]/30 mt-12"></div>
      </div>

      <div className="space-y-0 relative">
        
        {/* Background Vertical Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/5 hidden lg:block -translate-x-1/2"></div>

        {steps.map((step, i) => (
          <div 
            key={i} 
            className="group relative py-16 md:py-24 border-b border-white/5 last:border-0"
          >
            <div className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-32 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
              
              <div className="flex flex-col items-center lg:w-1/2 space-y-4">
                <div className="text-[#a3e635] opacity-40 group-hover:opacity-100 transition-all duration-700 scale-125 md:scale-[1.5]">
                  {step.icon}
                </div>
                <span className="text-white/10 font-black text-6xl md:text-8xl group-hover:text-[#a3e635]/10 transition-colors duration-700">
                  0{i + 1}
                </span>
              </div>

              <div className={`lg:w-1/2 text-center ${i % 2 === 0 ? 'lg:text-left' : 'lg:text-right'}`}>
                <div className="space-y-4">
                  <h3 className="text-white font-light text-2xl md:text-4xl tracking-[0.2em] uppercase group-hover:text-[#a3e635] transition-colors duration-500">
                    {step.title}
                  </h3>
                  <p className="text-white/30 text-xs md:text-sm tracking-widest leading-relaxed max-w-md mx-auto lg:mx-0 font-light">
                    {step.desc}
                  </p>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      <div className="mt-32 text-center">
        <p className="text-white/10 text-[9px] tracking-[1em] uppercase">
          End of Step-by-Step Guide
        </p>
      </div>
    </section>
  );
};

export default Process;