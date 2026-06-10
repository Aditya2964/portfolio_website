import useIntersectionObserver from '../hooks/useIntersectionObserver';

export default function Certs() {
  const [ref, isVisible] = useIntersectionObserver({ triggerOnce: true, threshold: 0.15 });

  const achievements = [
    {
      title: 'Open Source Contributions',
      description: 'Actively contributing to open-source projects, improving code quality, and collaborating with global developer communities.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      ),
      color: 'from-blue-500/10 to-cyan-500/5'
    },
    {
      title: 'Software Development Projects',
      description: 'Built and deployed full-stack applications with modern technologies, focusing on user experience and scalability.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
        </svg>
      ),
      color: 'from-purple-500/10 to-pink-500/5'
    },
    {
      title: 'Problem Solving Practice',
      description: 'Continuously solving algorithmic problems, optimizing solutions, and improving data structures knowledge through competitive programming.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      ),
      color: 'from-green-500/10 to-emerald-500/5'
    },
    {
      title: 'Continuous Learning',
      description: 'Committed to staying current with industry trends, exploring new technologies, and deepening expertise in full-stack development.',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
        </svg>
      ),
      color: 'from-orange-500/10 to-amber-500/5'
    }
  ];

  return (
    <section 
      id="achievements" 
      ref={ref}
      className={`py-24 px-6 md:px-12 relative transition-all duration-1000 ${
        isVisible ? 'reveal-visible' : 'reveal-hidden'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="flex flex-col mb-16 items-center text-center">
          <span className="font-mono text-accent-sky text-sm tracking-widest uppercase font-semibold">
            05. Highlights
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white mt-2">
            Achievements & Focus
          </h2>
          <div className="h-1 w-20 bg-accent-sky mt-4 rounded-full"></div>
        </div>

        {/* Achievements Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievements.map((achievement, idx) => (
            <div 
              key={idx}
              className={`p-8 rounded-2xl glass-card glass-card-hover bg-gradient-to-tr ${achievement.color} border border-white/5 flex flex-col h-full group`}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-accent-sky/10 border border-accent-sky/20 flex items-center justify-center text-accent-sky group-hover:scale-110 transition-transform duration-300 mb-6">
                {achievement.icon}
              </div>

              {/* Title */}
              <h3 className="font-display font-extrabold text-white text-lg group-hover:text-accent-sky transition-colors duration-300 mb-3">
                {achievement.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-text-muted leading-relaxed flex-grow">
                {achievement.description}
              </p>

              {/* Bottom accent line on hover */}
              <div className="mt-6 pt-4 border-t border-white/5 group-hover:border-accent-sky/30 transition-colors duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
