export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-slate-950/60 backdrop-blur-sm relative z-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo / Branding */}
        <div className="text-center md:text-left">
          <a href="#home" className="font-display font-bold text-xl text-white tracking-tight hover:text-accent-sky transition-colors">
            Aditya Mistari
          </a>
          <p className="text-xs text-text-muted mt-1.5 font-mono">
            Full Stack Developer | Computer Science Student
          </p>
        </div>

        {/* Links / Copyright */}
        <div className="flex flex-col items-center md:items-end gap-2">
          <div className="flex items-center gap-6 text-sm text-text-muted">
            <a href="#about" className="hover:text-white transition-colors duration-200">About</a>
            <a href="#projects" className="hover:text-white transition-colors duration-200">Projects</a>
            <a href="#experience" className="hover:text-white transition-colors duration-200">Experience</a>
            <a href="#contact" className="hover:text-white transition-colors duration-200">Contact</a>
          </div>
          
          <p className="text-xs text-slate-500 mt-2">
            &copy; {new Date().getFullYear()} Aditya Mistari. All rights reserved.
          </p>
        </div>
      </div>

      {/* Back to Top button floating anchor helper */}
      <a 
        href="#home" 
        className="absolute right-6 md:right-12 bottom-6 p-2 rounded-lg bg-slate-800/40 border border-slate-700/50 hover:border-accent-sky/30 hover:text-accent-sky transition-all duration-300"
        aria-label="Back to Top"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </a>
    </footer>
  );
}
