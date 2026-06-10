import useIntersectionObserver from '../hooks/useIntersectionObserver';

export default function Projects() {
  const [ref, isVisible] = useIntersectionObserver({ triggerOnce: true, threshold: 0.15 });

  const projectList = [
    {
      title: 'CivicGuide',
      description: 'A smart civic assistance platform designed to simplify access to public services and information. Features a user-friendly interface with service information management and scalable architecture for real-world problem solving.',
      role: 'Full Stack Developer',
      tech: ['React', 'Node.js', 'MongoDB', 'Express.js', 'REST APIs'],
      graphicClass: 'from-blue-500/20 to-slate-900',
      svgGraphic: (
        <svg className="w-16 h-16 text-blue-400 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      github: 'https://github.com/Aditya2964/CivicGuide',
      liveLink: null
    },
    {
      title: 'Personal Portfolio Website',
      description: 'A modern, responsive portfolio website showcasing skills, projects, and professional achievements. Built with React and Tailwind CSS, featuring smooth animations, dark theme UI, and optimized for recruiter engagement.',
      role: 'Full Stack Developer',
      tech: ['React', 'Tailwind CSS', 'Vite', 'JavaScript', 'Responsive Design'],
      graphicClass: 'from-purple-500/20 to-slate-900',
      svgGraphic: (
        <svg className="w-16 h-16 text-purple-400 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      github: null,
      liveLink: '#home'
    },
    {
      title: 'Coming Soon',
      description: 'Exciting new project in development. Exploring innovative solutions combining modern web technologies with real-world applications. Stay tuned for updates!',
      role: 'In Progress',
      tech: ['TBD', 'Full Stack', 'Innovative', 'Scalable'],
      graphicClass: 'from-emerald-500/20 to-slate-900',
      svgGraphic: (
        <svg className="w-16 h-16 text-emerald-400 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      github: null,
      liveLink: null
    }
  ];

  return (
    <section 
      id="projects" 
      ref={ref}
      className={`py-24 px-6 md:px-12 relative transition-all duration-1000 ${
        isVisible ? 'reveal-visible' : 'reveal-hidden'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="flex flex-col mb-16">
          <span className="font-mono text-accent-sky text-sm tracking-widest uppercase font-semibold">
            03. Projects
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white mt-2">
            Featured Work
          </h2>
          <div className="h-1 w-20 bg-accent-sky mt-4 rounded-full"></div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projectList.map((project, idx) => (
            <div 
              key={idx}
              className="group rounded-2xl glass-card border border-white/5 overflow-hidden flex flex-col h-full hover:shadow-[0_20px_50px_rgba(15,23,42,0.8)] hover:border-accent-sky/20 transition-all duration-300"
            >
              {/* Graphic Placeholder/Hero */}
              <div className={`h-48 md:h-56 bg-gradient-to-tr ${project.graphicClass} flex items-center justify-center relative overflow-hidden`}>
                {/* Visual Graphic Representation */}
                {project.svgGraphic}
                
                {/* Role Tag overlay */}
                <span className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-sm border border-white/10 text-xs font-mono text-accent-sky px-3 py-1 rounded-full font-semibold">
                  {project.role}
                </span>

                {/* Aesthetic bottom overlay line */}
                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent"></div>
              </div>

              {/* Card Body */}
              <div className="p-8 flex flex-col flex-grow">
                {/* Project Title */}
                <h3 className="font-display font-bold text-white text-xl md:text-2xl group-hover:text-accent-sky transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-text-muted mt-4 text-sm md:text-base leading-relaxed flex-grow">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2.5 mt-6">
                  {project.tech.map((tag, tIdx) => (
                    <span 
                      key={tIdx}
                      className="text-xs font-mono text-accent-sky/95 bg-accent-sky/5 border border-accent-sky/15 px-3 py-1.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTAs */}
                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/5">
                  {project.github ? (
                    <a 
                      href={project.github}
                      target="_blank" 
                      rel="noreferrer"
                      className="flex-1 py-3 px-4 rounded-xl bg-slate-800/40 border border-slate-700/50 text-white font-semibold text-center text-sm hover:bg-slate-800 hover:border-slate-600 transition-colors duration-300 flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      View Code
                    </a>
                  ) : (
                    <div className="flex-1 py-3 px-4 rounded-xl bg-slate-800/20 border border-slate-700/30 text-slate-400 font-semibold text-center text-sm flex items-center justify-center gap-2">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      Coming Soon
                    </div>
                  )}
                  {project.liveLink && (
                    <a 
                      href={project.liveLink}
                      className="flex-1 py-3 px-4 rounded-xl bg-accent-sky text-primary-bg font-bold text-center text-sm hover:shadow-[0_0_20px_-3px_rgba(56,189,248,0.3)] hover:brightness-110 transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <span>View Live</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
