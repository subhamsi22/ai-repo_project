const HeroSection = () => {
  const scrollToRegister = () => {
    document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-gradient min-h-screen flex items-center relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-orange-500/15 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-700/10 rounded-full blur-3xl"></div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-white">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-sm font-medium text-white/90">Enrollments Open for Summer 2026</span>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
              AI &amp; Robotics{' '}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">
                Summer Workshop
              </span>
            </h1>

            <p className="text-white/75 text-lg sm:text-xl leading-relaxed mb-8 max-w-xl">
              Ignite your child's passion for technology! A fun, hands-on workshop where
              kids build real robots, code AI projects, and unlock the future —
              all from the comfort of home.
            </p>

            {/* Quick Info Chips */}
            <div className="flex flex-wrap gap-3 mb-10">
              {[
                { icon: '👦', label: 'Age 8–14 Yrs' },
                { icon: '📅', label: '4 Weeks' },
                { icon: '💻', label: 'Online' },
                { icon: '💰', label: '₹2,999' },
              ].map((chip) => (
                <span
                  key={chip.label}
                  className="glass px-4 py-2 rounded-full text-sm font-medium text-white flex items-center gap-1.5"
                >
                  <span>{chip.icon}</span>
                  {chip.label}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToRegister}
                id="hero-enroll-btn"
                className="bg-brand-orange hover:bg-orange-600 text-white font-bold text-lg px-8 py-4 rounded-full glow-btn flex items-center justify-center gap-2"
              >
                Enroll Now →
              </button>
              <button
                onClick={() => document.getElementById('details')?.scrollIntoView({ behavior: 'smooth' })}
                className="glass text-white font-semibold text-lg px-8 py-4 rounded-full hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Learn More ↓
              </button>
            </div>

            {/* Trust badges */}
            <div className="mt-10 flex items-center gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold font-display text-orange-400">500+</div>
                <div className="text-white/60 text-xs">Kids Enrolled</div>
              </div>
              <div className="w-px h-10 bg-white/20"></div>
              <div className="text-center">
                <div className="text-2xl font-bold font-display text-orange-400">4.9★</div>
                <div className="text-white/60 text-xs">Parent Rating</div>
              </div>
              <div className="w-px h-10 bg-white/20"></div>
              <div className="text-center">
                <div className="text-2xl font-bold font-display text-orange-400">98%</div>
                <div className="text-white/60 text-xs">Completion Rate</div>
              </div>
            </div>
          </div>

          {/* Right — Illustration card */}
          <div className="relative hidden lg:flex justify-center items-center">
            <div className="relative w-80 h-80">
              {/* Main card */}
              <div className="glass rounded-3xl p-8 text-center animate-float shadow-2xl">
                <div className="text-8xl mb-4">🤖</div>
                <div className="text-white font-display font-bold text-xl mb-1">AI &amp; Robotics</div>
                <div className="text-white/70 text-sm">Summer Workshop 2026</div>

                {/* Decorative badges */}
                <div className="absolute -top-4 -right-4 bg-orange-400 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg rotate-12">
                  NEW! 🎉
                </div>
                <div className="absolute -bottom-4 -left-4 bg-green-400 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg -rotate-6">
                  ONLINE ✓
                </div>
              </div>

              {/* Floating mini cards */}
              <div className="absolute -top-8 -left-12 glass rounded-2xl px-4 py-3 text-white text-sm font-medium" style={{ animationDelay: '0.5s' }}>
                <div className="flex items-center gap-2">
                  <span className="text-xl">🧠</span>
                  <div>
                    <div className="font-semibold text-xs">Machine Learning</div>
                    <div className="text-white/60 text-xs">Week 3</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-8 -right-12 glass rounded-2xl px-4 py-3 text-white text-sm font-medium">
                <div className="flex items-center gap-2">
                  <span className="text-xl">⚙️</span>
                  <div>
                    <div className="font-semibold text-xs">Build a Robot</div>
                    <div className="text-white/60 text-xs">Week 1</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#fafafa" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
