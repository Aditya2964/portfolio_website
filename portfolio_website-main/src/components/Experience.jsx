import useIntersectionObserver from '../hooks/useIntersectionObserver';

export default function Experience() {
  const [ref, isVisible] = useIntersectionObserver({ triggerOnce: true, threshold: 0.15 });

  const timelineEvents = [
    {
      role: 'Open Source Contributor',
      company: 'Community Projects',
      period: 'Ongoing',
      badge: 'Development',
      details: [
        'Contributing to collaborative software projects and improving coding skills.',
        'Understanding production workflows and industry best practices.',
        'Participating actively in developer communities and code reviews.'
      ]
    },
    {
      role: 'GSSoC Participant',
      company: 'Google Summer of Code',
      period: 'Active',
      badge: 'Learning',
      details: [
        'Learning industry-level development practices through open-source contributions.',
        'Working with mentors and experienced developers on real-world projects.',
        'Building software that impacts thousands of users worldwide.'
      ]
    },
    {
      role: 'Full Stack Developer',
      company: 'CivicGuide Project',
      period: 'Recent',
      badge: 'Project',
      details: [
        'Built a complete civic assistance platform with React frontend and Node.js backend.',
        'Implemented MongoDB database schema and REST APIs.',
        'Deployed scalable application architecture with focus on user experience.'
      ]
    }
  ];

  return (
    <section 
      id="experience" 
      ref={ref}
      className={`py-24 px-6 md:px-12 relative transition-all duration-1000 ${
        isVisible ? 'reveal-visible' : 'reveal-hidden'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="flex flex-col mb-16 items-center text-center">
          <span className="font-mono text-accent-sky text-sm tracking-widest uppercase font-semibold">
            04. Experience
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white mt-2">
            Professional Journey
          </h2>
          <div className="h-1 w-20 bg-accent-sky mt-4 rounded-full"></div>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto pl-8 sm:pl-0 sm:before:absolute sm:before:top-2 sm:before:bottom-2 sm:before:left-1/2 sm:before:w-[2px] sm:before:bg-slate-800 before:absolute before:top-2 before:bottom-2 before:left-[17px] before:w-[2px] before:bg-slate-800">
          {timelineEvents.map((event, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                key={idx} 
                className={`relative mb-12 sm:flex sm:justify-between items-center w-full group ${
                  isEven ? 'sm:flex-row-reverse' : ''
                }`}
              >
                {/* Connector Dot */}
                <div className="absolute left-[10px] sm:left-1/2 sm:-ml-[7px] top-[14px] w-3.5 h-3.5 rounded-full bg-slate-950 border-2 border-accent-sky group-hover:bg-accent-sky group-hover:scale-110 transition-all duration-300 z-10"></div>

                {/* Left/Right Container */}
                <div className="w-full sm:w-[45%]">
                  <div className="p-8 rounded-2xl glass-card glass-card-hover border border-white/5 relative">
                    {/* Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-mono text-accent-sky bg-accent-sky/10 border border-accent-sky/20 px-3 py-1 rounded-full font-semibold">
                        {event.badge}
                      </span>
                      <span className="text-xs font-mono text-text-muted">
                        {event.period}
                      </span>
                    </div>

                    <h3 className="font-display font-extrabold text-white text-xl">
                      {event.role}
                    </h3>
                    <h4 className="font-display font-semibold text-slate-300 text-sm mt-1">
                      {event.company}
                    </h4>

                    {/* Bullet List Details */}
                    <ul className="mt-4 space-y-2 text-sm text-text-muted">
                      {event.details.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2 leading-relaxed">
                          <span className="text-accent-sky mt-1 text-[10px]">✦</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Spacer to align empty half */}
                <div className="hidden sm:block w-[45%]"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
