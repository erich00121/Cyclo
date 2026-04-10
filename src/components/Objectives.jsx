import React, { useState } from 'react';
import cyclogo from "../assets/cyclogo.png";

const Objectives = () => {
  const [focus, setFocus] = useState(null);
  // State para sa Read More toggle
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="relative w-full py-24 bg-transparent px-6 md:px-12 font-['Inter'] selection:bg-[#a3e635] selection:text-slate-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* --- LEFT SIDE: THE TEXT CONTENT --- */}
        <div className="relative z-10 space-y-10">
          <div>
            <h2 className="text-white text-4xl md:text-5xl font-black tracking-tighter uppercase mb-6">
              About <span className="text-[#a3e635]">Cyclo</span>
            </h2>
            
            <div className="space-y-4">
              <p className="relative text-slate-400 text-lg md:text-xl leading-relaxed font-medium transition-all duration-500">
                We are redefining waste management by 
                
                <span 
                  onMouseEnter={() => setFocus('iot')}
                  onMouseLeave={() => setFocus(null)}
                  className={`transition-all duration-300 cursor-help mx-1 inline-block
                             ${focus === 'iot' ? 'text-white border-b-2 border-[#a3e635]' : 'text-slate-500'}`}
                >
                  integrating high-precision IoT sensors
                </span> 
                
                to eliminate recycling guesswork, transforming our community into a sustainable ecosystem where every bottle translates to 
                
                <span 
                  onMouseEnter={() => setFocus('value')}
                  onMouseLeave={() => setFocus(null)}
                  className={`transition-all duration-300 cursor-pointer mx-1 px-2 rounded bg-opacity-20
                             ${focus === 'value' ? 'text-slate-900 bg-[#a3e635]' : 'text-slate-500'}`}
                >
                  instant value
                </span> 

                and real-time data becomes 
                
                <span 
                  onMouseEnter={() => setFocus('progress')}
                  onMouseLeave={() => setFocus(null)}
                  className={`transition-all duration-300 italic mx-1
                             ${focus === 'progress' ? 'text-white' : 'text-slate-500'}`}
                >
                  tangible progress
                </span> 
                for everyone.
              </p>

              {/* --- HIDDEN PARAGRAPH --- */}
              <div className={`overflow-hidden transition-all duration-700 ease-in-out ${isExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="text-slate-400 text-lg md:text-xl leading-relaxed font-medium pt-4 border-t border-white/5">
                  Our mission extends beyond just collection. By leveraging smart technology, Cyclo provides deep insights into local recycling habits, allowing local governments and organizations to optimize their sustainability efforts while rewarding citizens for their environmental contributions.
                </p>
              </div>
            </div>
          </div>

          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-8 py-3 bg-black text-white text-xs font-bold rounded-full border border-white/20 hover:bg-[#a3e635] hover:text-black transition-all duration-300 uppercase tracking-widest"
          >
            {isExpanded ? 'Show Less' : 'Read More'}
          </button>
        </div>

        {/* --- RIGHT SIDE: THE VISUAL ELEMENT --- */}
        <div className="relative flex justify-center items-center h-[500px] lg:h-[600px] w-full overflow-hidden">
          <div className="absolute inset-0 opacity-20 pointer-events-none" 
               style={{ backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)`, backgroundSize: '40px 40px' }}>
          </div>

          <div className={`absolute w-[400px] h-[400px] rounded-full bg-[#a3e635]/10 blur-[100px] transition-all duration-1000 ${focus ? 'opacity-40 scale-125' : 'opacity-10 scale-100'}`}></div>

          <div className={`relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center transition-all duration-1000 ${focus ? 'scale-105' : 'scale-100'}`}>
            <div className="absolute inset-0 border-[1px] border-white/5 rounded-full"></div>
            <div className="absolute inset-[-10px] border-[1px] border-dashed border-[#a3e635]/20 rounded-full animate-[spin_40s_linear_infinite]"></div>
            <div className="absolute inset-6 border-[1px] border-white/5 rounded-full ring-1 ring-inset ring-white/5"></div>

            <div className="relative z-10 p-12">
              <img 
                src={cyclogo} 
                className={`w-32 md:w-52 h-auto drop-shadow-[0_0_40px_rgba(163,230,53,0.15)] transition-all duration-700 ease-out
                           ${focus ? 'scale-110 brightness-110' : 'scale-100 brightness-75 grayscale-[30%]'}`}
                alt="Cyclo Visualization"
              />
            </div>

            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white/10 group-hover:border-[#a3e635]/30 transition-colors"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white/10 group-hover:border-[#a3e635]/30 transition-colors"></div>
          </div>

          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent -z-10"></div>
          <div className="absolute left-1/2 top-0 h-full w-px bg-gradient-to-b from-transparent via-white/5 to-transparent -z-10"></div>
        </div>
      </div>
    </section>
  );
};

export default Objectives;