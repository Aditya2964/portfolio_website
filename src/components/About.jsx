import useIntersectionObserver from '../hooks/useIntersectionObserver';

export default function About() {
  const [ref, isVisible] = useIntersectionObserver({ triggerOnce: true, threshold: 0.15 });

  return (
    <section 
      id="about" 
      ref={ref}
      className={`py-24 px-6 md:px-12 relative transition-all duration-1000 ${
        isVisible ? 'reveal-visible' : 'reveal-hidden'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="flex flex-col mb-16">
          <span className="font-mono text-accent-sky text-sm tracking-widest uppercase font-semibold">
            01. About Me
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white mt-2">
            Who I Am
          </h2>
          <div className="h-1 w-20 bg-accent-sky mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Bio Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-display font-bold text-xl md:text-2xl text-slate-100">
              Passionate Developer & Problem Solver
            </h3>
            
            <p className="text-text-muted leading-relaxed">
              I'm a Computer Science student passionate about software engineering, web technologies, and open-source development. I enjoy transforming ideas into efficient, scalable, and user-friendly applications through clean code and creative problem-solving.
            </p>
            
            <p className="text-text-muted leading-relaxed">
              My focus is on writing clean, maintainable code and continuously improving my skills through hands-on projects and collaboration. I'm enthusiastic about exploring new technologies and solving real-world problems that impact users and businesses.
            </p>

            <p className="text-text-muted leading-relaxed">
              When I'm not coding, I'm exploring emerging technologies, contributing to open-source projects, or working on side projects that challenge my skills and creativity.
            </p>

            <div className="p-6 rounded-2xl glass-card border border-white/5 space-y-4">
              <h4 className="font-display font-bold text-slate-200 text-lg">Core Interests</h4>
              <div className="grid grid-cols-2 gap-4 text-sm text-text-muted">
                <div className="flex items-center gap-2">
                  <span className="text-accent-sky">✦</span> Full Stack Development
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-accent-sky">✦</span> Web Technologies
                </div>
                <div className="flex items-center gap-2 font-display">
                  <span className="text-accent-sky">✦</span> Open Source
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-accent-sky">✦</span> Problem Solving
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Key Stats */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-display font-bold text-xl md:text-2xl text-slate-100 mb-4">
              By The Numbers
            </h3>

            <div className="space-y-6">
              <div className="p-6 rounded-2xl glass-card glass-card-hover border border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-display font-bold text-white">Projects Built</h4>
                  <span className="text-2xl font-extrabold text-accent-sky">5+</span>
                </div>
                <p className="text-sm text-text-muted">Full-stack and specialized projects</p>
              </div>

              <div className="p-6 rounded-2xl glass-card glass-card-hover border border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-display font-bold text-white">Technologies</h4>
                  <span className="text-2xl font-extrabold text-accent-sky">10+</span>
                </div>
                <p className="text-sm text-text-muted">Across frontend, backend, and databases</p>
              </div>

              <div className="p-6 rounded-2xl glass-card glass-card-hover border border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-display font-bold text-white">Open Source</h4>
                  <span className="text-2xl font-extrabold text-accent-sky">Active</span>
                </div>
                <p className="text-sm text-text-muted">Contributing to community projects</p>
              </div>

              <div className="p-6 rounded-2xl glass-card glass-card-hover border border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-display font-bold text-white">Continuous Learning</h4>
                  <span className="text-2xl font-extrabold text-accent-sky">Always</span>
                </div>
                <p className="text-sm text-text-muted">Staying current with industry trends</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
