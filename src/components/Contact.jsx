import { useState } from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

export default function Contact() {
  const [ref, isVisible] = useIntersectionObserver({ triggerOnce: true, threshold: 0.15 });
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitStatus, setSubmitStatus] = useState(null); // 'loading', 'success', 'error'

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus('loading');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: 'YOUR_ACCESS_KEY_HERE', // User should replace this with their actual token
          subject: `New Portfolio Message from ${formState.name}`,
          from_name: formState.name,
          email: formState.email,
          message: formState.message,
        }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormState({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error(error);
      setSubmitStatus('error');
    }
  };

  return (
    <section 
      id="contact" 
      ref={ref}
      className={`py-24 px-6 md:px-12 relative transition-all duration-1000 ${
        isVisible ? 'reveal-visible' : 'reveal-hidden'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="flex flex-col mb-16 items-center text-center">
          <span className="font-mono text-accent-sky text-sm tracking-widest uppercase font-semibold">
            06. Connect
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white mt-2">
            Get In Touch
          </h2>
          <div className="h-1 w-20 bg-accent-sky mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          {/* Left Column: Social Links & Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="font-display font-bold text-xl md:text-2xl text-slate-100 mb-4">
                Let's build something amazing together
              </h3>
              <p className="text-text-muted leading-relaxed text-sm md:text-base">
                I'm always open to new opportunities, collaborations, and interesting projects. 
                Whether you have a question or just want to say hello, feel free to reach out!
              </p>
            </div>

            {/* Direct Contacts Info */}
            <div className="space-y-4 text-sm text-text-muted">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-accent-sky" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-accent-sky font-semibold">adityamistari4@gmail.com</span>
              </div>
              <a href="https://github.com/Aditya2964" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-accent-sky transition-colors duration-200">
                <svg className="w-5 h-5 text-accent-sky" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                </svg>
                github.com/Aditya2964
              </a>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-accent-sky" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                <span className="text-accent-sky font-semibold">Aditya Mistari</span>
              </div>
            </div>

            {/* Social Profile Anchors */}
            <div className="flex items-center gap-4 pt-4">
              <a 
                href="https://github.com/Aditya2964" 
                target="_blank" 
                rel="noreferrer"
                className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:border-accent-sky/40 hover:text-accent-sky hover:-translate-y-1 transition-all duration-300"
                aria-label="GitHub Profile"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                </svg>
              </a>
              <a 
                href="https://www.linkedin.com/in/aditya-mistari-a16644338/" 
                target="_blank" 
                rel="noreferrer"
                className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:border-accent-sky/40 hover:text-accent-sky hover:-translate-y-1 transition-all duration-300"
                aria-label="LinkedIn Profile"
                
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column: Glassmorphic Contact Form */}
          <div className="lg:col-span-7 p-8 rounded-2xl glass-card border border-white/5 shadow-2xl relative">
            <form onSubmit={handleFormSubmit} className="space-y-6">
              {/* Name Input */}
              <div className="relative">
                <input 
                  type="text" 
                  name="name"
                  id="name"
                  value={formState.name}
                  onChange={handleInputChange}
                  required
                  placeholder=" " 
                  className="w-full bg-slate-900/40 border border-slate-700/50 rounded-xl px-4 py-4 text-white placeholder-transparent focus:border-accent-sky focus:ring-1 focus:ring-accent-sky outline-none transition-all duration-300 peer text-sm"
                />
                <label 
                  htmlFor="name" 
                  className="absolute left-4 top-4 text-sm text-text-muted transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-xs peer-focus:text-accent-sky peer-[:not(:placeholder-shown)]:top-1 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  Your Name
                </label>
              </div>

              {/* Email Input */}
              <div className="relative">
                <input 
                  type="email" 
                  name="email"
                  id="email"
                  value={formState.email}
                  onChange={handleInputChange}
                  required
                  placeholder=" " 
                  className="w-full bg-slate-900/40 border border-slate-700/50 rounded-xl px-4 py-4 text-white placeholder-transparent focus:border-accent-sky focus:ring-1 focus:ring-accent-sky outline-none transition-all duration-300 peer text-sm"
                />
                <label 
                  htmlFor="email" 
                  className="absolute left-4 top-4 text-sm text-text-muted transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-xs peer-focus:text-accent-sky peer-[:not(:placeholder-shown)]:top-1 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  Your Email Address
                </label>
              </div>

              {/* Message Textarea */}
              <div className="relative">
                <textarea 
                  name="message"
                  id="message"
                  rows="5"
                  value={formState.message}
                  onChange={handleInputChange}
                  required
                  placeholder=" " 
                  className="w-full bg-slate-900/40 border border-slate-700/50 rounded-xl px-4 py-4 text-white placeholder-transparent focus:border-accent-sky focus:ring-1 focus:ring-accent-sky outline-none transition-all duration-300 peer text-sm resize-none"
                />
                <label 
                  htmlFor="message" 
                  className="absolute left-4 top-4 text-sm text-text-muted transition-all duration-300 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-xs peer-focus:text-accent-sky peer-[:not(:placeholder-shown)]:top-1 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  Your Message
                </label>
              </div>

              {/* Submit Trigger */}
              <button 
                type="submit" 
                disabled={submitStatus === 'loading'}
                className="w-full py-4 rounded-xl bg-accent-sky text-primary-bg font-bold text-sm tracking-wider uppercase hover:shadow-[0_0_20px_-3px_rgba(56,189,248,0.4)] hover:brightness-110 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              >
                {submitStatus === 'loading' ? 'Sending Message...' : 'Send Message'}
              </button>

              {/* Success/Error States feedback */}
              {submitStatus === 'success' && (
                <p className="text-emerald-400 text-sm text-center font-medium animate-pulse mt-2">
                  ✓ Message sent successfully! I will get back to you shortly.
                </p>
              )}
              {submitStatus === 'error' && (
                <p className="text-red-400 text-sm text-center font-medium mt-2">
                  ✗ Failed to send message. Please try emailing directly.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
