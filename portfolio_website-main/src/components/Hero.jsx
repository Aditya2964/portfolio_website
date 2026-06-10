import { useEffect, useState } from 'react';
import aditya from '../assets/aditya.webp';

export default function Hero () {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timeoutId = setTimeout(() => setLoaded(true), 0);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Decorative Night Mode Light Glows */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-[#811D87]/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-[#811D87]/3 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Introductions */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
          {/* Subtitle / Intro tag */}
          <div className={`transition-all duration-700 delay-100 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            <span className="font-mono text-[#811D87] text-sm md:text-base tracking-widest font-semibold uppercase bg-[#811D87]/10 px-4 py-1.5 rounded-full border border-[#811D87]/10">
              Welcome to my portfolio
            </span>
          </div>

          {/* Main Title Name */}
          <h1 className={`mt-6 font-display font-extrabold text-5xl md:text-7xl leading-tight text-white tracking-tight transition-all duration-700 delay-300 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}>
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-[#811D87] via-rose-400 to-white bg-clip-text text-transparent">
              Aditya Mistari
            </span>
          </h1>

          {/* Specialization Roll */}
          <h2 className={`mt-4 font-display font-semibold text-2xl md:text-3xl text-slate-200 transition-all duration-700 delay-500 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}>
            Full Stack Developer
            <span className="block text-[#811D87] font-medium text-lg md:text-xl font-mono mt-1">
              [ Computer Science Student ]
            </span>
          </h2>

          {/* Quick Pitch */}
          <p className={`mt-6 text-text-muted text-base md:text-lg max-w-xl leading-relaxed transition-all duration-700 delay-700 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}>
            Building scalable digital solutions through clean code, creativity, and continuous learning. 
            I specialize in full-stack development, problem solving, and creating real-world projects that combine technology with user needs.
          </p>

          {/* CTAs */}
          <div className={`mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto transition-all duration-700 delay-900 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}>
            <a 
              href="#projects" 
              className="px-8 py-4 rounded-full bg-[#811D87] text-white font-bold hover:shadow-[0_0_25px_-5px_rgba(216,18,91,0.5)] hover:scale-[1.02] hover:brightness-110 active:scale-[0.98] transition-all duration-300 text-center shadow-lg"
            >
              View My Work
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 rounded-full bg-[#2C2E39]/60 backdrop-blur-sm border border-slate-700/50 text-white font-bold hover:bg-[#2C2E39]/90 hover:border-slate-600 active:scale-[0.98] transition-all duration-300 text-center"
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* Right Column: Visual Element with Code Animation */}
        <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
          <div className={`relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 transition-all duration-1000 delay-300 ${
            loaded ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-90 -rotate-6'
          }`}>
            {/* Spinning background halo rings */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#811D87]/40 via-transparent to-[#811D87]/5 animate-spin-slow border-2 border-dashed border-[#811D87]/20"></div>
            <div className="absolute -inset-4 rounded-full bg-gradient-to-bl from-[#811D87]/30 via-transparent to-[#811D87]/10 animate-pulse-slow"></div>

            {/* Photo frame */}
            <div className="absolute inset-4 rounded-full bg-[#2C2E39] shadow-[0_0_50px_rgba(216,18,91,0.25)] flex items-center justify-center border-4 border-slate-800/80 backdrop-blur-xl group overflow-hidden">
              {/* Professional photo, scaling up on hover */}
              <img 
                src={aditya} 
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover select-none object-center transform transition-transform duration-700 group-hover:scale-110"
              />

              {/* Hover sweep overlay light */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1200ms] ease-out"></div>
            </div>

            {/* Accent floating dots around avatar */}
            <div className="absolute -top-2 left-1/4 w-3 h-3 rounded-full bg-[#811D87]/60 animate-ping"></div>
            <div className="absolute bottom-4 right-8 w-2 h-2 rounded-full bg-[#811D87]/40"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
