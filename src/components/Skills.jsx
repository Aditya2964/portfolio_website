import useIntersectionObserver from '../hooks/useIntersectionObserver';

export default function Skills() {
  const [ref, isVisible] = useIntersectionObserver({ triggerOnce: true, threshold: 0.15 });

  const skillGroups = [
    {
      title: 'Frontend',
      icon: (
        <svg className="w-6 h-6 text-accent-sky" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Responsive Design', 'Tailwind CSS']
    },
    {
      title: 'Backend',
      icon: (
        <svg className="w-6 h-6 text-accent-sky" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
      ),
      skills: ['Node.js', 'Express.js', 'REST APIs', 'Authentication']
    },
    {
      title: 'Database',
      icon: (
        <svg className="w-6 h-6 text-accent-sky" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      ),
      skills: ['MongoDB', 'SQL', 'Firebase', 'Data Modeling']
    },
    {
      title: 'Programming Languages',
      icon: (
        <svg className="w-6 h-6 text-accent-sky" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      skills: ['JavaScript', 'Python', 'Java', 'C', 'C++']
    },
    {
      title: 'Data Structures & Algorithms',
      icon: (
        <svg className="w-6 h-6 text-accent-sky" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      skills: ['Problem Solving', 'OOP', 'Algorithm Design', 'Performance Optimization']
    },
    {
      title: 'Tools & Platforms',
      icon: (
        <svg className="w-6 h-6 text-accent-sky" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      skills: ['Git & GitHub', 'VS Code', 'Postman', 'Linux', 'Command Line']
    }
  ];

  return (
    <section 
      id="skills" 
      ref={ref}
      className={`py-24 px-6 md:px-12 relative transition-all duration-1000 ${
        isVisible ? 'reveal-visible' : 'reveal-hidden'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="flex flex-col mb-16 items-center text-center">
          <span className="font-mono text-accent-sky text-sm tracking-widest uppercase font-semibold">
            02. Tech Stack
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white mt-2">
            Skills & Technologies
          </h2>
          <div className="h-1 w-20 bg-accent-sky mt-4 rounded-full"></div>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillGroups.map((group, index) => (
            <div 
              key={index}
              className="p-8 rounded-2xl glass-card glass-card-hover flex flex-col h-full"
            >
              {/* Header Icon + Title */}
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-accent-sky/10 border border-accent-sky/20">
                  {group.icon}
                </div>
                <h3 className="font-display font-bold text-white text-lg leading-tight">
                  {group.title}
                </h3>
              </div>

              {/* Skills list */}
              <ul className="space-y-3 mt-auto">
                {group.skills.map((skill, sIdx) => (
                  <li key={sIdx} className="flex items-center gap-3 text-sm text-text-muted">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-sky"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
