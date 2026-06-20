const details = [
  {
    icon: '👦',
    label: 'Age Group',
    value: '8 – 14 Years',
    bg: 'from-violet-50 to-purple-50',
    border: 'border-purple-200',
    iconBg: 'bg-purple-100',
  },
  {
    icon: '⏱️',
    label: 'Duration',
    value: '4 Weeks',
    bg: 'from-blue-50 to-indigo-50',
    border: 'border-indigo-200',
    iconBg: 'bg-indigo-100',
  },
  {
    icon: '💻',
    label: 'Mode',
    value: 'Online (Live)',
    bg: 'from-green-50 to-emerald-50',
    border: 'border-emerald-200',
    iconBg: 'bg-emerald-100',
  },
  {
    icon: '💰',
    label: 'Workshop Fee',
    value: '₹2,999',
    bg: 'from-orange-50 to-amber-50',
    border: 'border-orange-200',
    iconBg: 'bg-orange-100',
  },
  {
    icon: '📅',
    label: 'Start Date',
    value: '15 July 2026',
    bg: 'from-rose-50 to-pink-50',
    border: 'border-rose-200',
    iconBg: 'bg-rose-100',
  },
];

const WorkshopDetails = () => {
  return (
    <section id="details" className="py-20 px-4 sm:px-6 lg:px-8 bg-fafafa">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-purple-50 border border-purple-200 rounded-full px-4 py-1.5 mb-4">
            <span className="w-2 h-2 rounded-full bg-brand-purple"></span>
            <span className="text-brand-purple text-sm font-semibold">Workshop Details</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-dark mb-3">
            Everything You Need to Know
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            All the key information about the AI &amp; Robotics Summer Workshop at a glance.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {details.map((item, i) => (
            <div
              key={item.label}
              className={`bg-gradient-to-br ${item.bg} border ${item.border} rounded-2xl p-6 card-hover cursor-default`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={`w-14 h-14 ${item.iconBg} rounded-xl flex items-center justify-center text-2xl mb-4`}>
                {item.icon}
              </div>
              <div className="text-gray-500 text-sm font-medium uppercase tracking-wider mb-1">
                {item.label}
              </div>
              <div className="font-display font-bold text-2xl text-brand-dark">
                {item.value}
              </div>
            </div>
          ))}

          {/* Special CTA Card */}
          <div className="bg-gradient-to-br from-brand-purple to-brand-violet rounded-2xl p-6 card-hover text-white flex flex-col justify-between">
            <div>
              <div className="text-4xl mb-3">🚀</div>
              <div className="font-display font-bold text-xl mb-2">
                Limited Seats Available!
              </div>
              <p className="text-white/80 text-sm leading-relaxed">
                Only 30 seats per batch. Secure your child's spot before they fill up.
              </p>
            </div>
            <button
              onClick={() => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-5 bg-white text-brand-purple font-bold text-sm px-5 py-2.5 rounded-full hover:bg-orange-50 transition-all duration-300"
            >
              Book a Seat →
            </button>
          </div>
        </div>

        {/* Schedule ribbon */}
        <div className="mt-10 bg-gradient-to-r from-brand-dark via-brand-indigo to-brand-dark rounded-2xl p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="text-4xl">📋</span>
            <div>
              <div className="font-display font-bold text-lg">Workshop Schedule</div>
              <div className="text-white/70 text-sm">Monday – Friday | 5:00 PM – 7:00 PM IST</div>
            </div>
          </div>
          <div className="flex gap-4 text-center">
            {['Week 1\nIntro to Robotics', 'Week 2\nCoding with Python', 'Week 3\nAI Basics', 'Week 4\nFinal Project'].map((w) => (
              <div key={w} className="glass rounded-xl px-3 py-2">
                {w.split('\n').map((line, i) => (
                  <div key={i} className={i === 0 ? 'font-bold text-xs' : 'text-white/60 text-xs'}>
                    {line}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkshopDetails;
