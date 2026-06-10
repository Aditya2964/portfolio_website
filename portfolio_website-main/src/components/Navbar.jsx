import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'py-4 bg-primary-bg/75 backdrop-blur-md border-b border-white/5 shadow-lg' 
        : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand/Logo */}
        <a href="#home" className="font-display font-bold text-2xl tracking-tight text-white flex items-center gap-2 group">
          <span className="text-accent-sky transition-transform duration-300 group-hover:scale-110">&lt;</span>
          Aditya.dev
          <span className="text-accent-sky transition-transform duration-300 group-hover:scale-110">/&gt;</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  className="text-text-muted hover:text-white font-medium transition-colors duration-300 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-accent-sky after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <a 
            href="/resume.pdf" 
            download="Aditya_Mistari_Resume.pdf"
            className="px-5 py-2 rounded-full border border-accent-sky/40 text-accent-sky hover:bg-accent-sky/10 transition-all duration-300 font-semibold text-sm shadow-[0_0_15px_-3px_rgba(56,189,248,0.1)]"
            aria-label="Download Resume"
          >
            Resume
          </a>
        </div>

        {/* Mobile Hamburger Trigger */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="lg:hidden text-white hover:text-accent-sky transition-colors focus:outline-none"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="navbar-mobile-menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <div id="navbar-mobile-menu" className={`fixed inset-0 top-[72px] bg-primary-bg/95 backdrop-blur-lg lg:hidden transition-all duration-300 ${
        isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'
      }`}>
        <ul className="flex flex-col items-center justify-center h-full gap-8 text-xl">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-text-muted hover:text-white font-semibold transition-colors"
              >
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <a 
              href="/resume.pdf"
              download="Aditya_Mistari_Resume.pdf"
              onClick={() => setIsOpen(false)}
              className="mt-4 inline-block px-8 py-3 rounded-full bg-accent-sky text-primary-bg font-bold hover:bg-white hover:shadow-lg transition-all duration-300"
              aria-label="Download Resume"
            >
            Download Resume
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
