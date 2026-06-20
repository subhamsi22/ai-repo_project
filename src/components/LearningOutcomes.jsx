const outcomes = [
  {
    emoji: "\uD83E\uDD16",
    title: "Build & Program a Robot",
    description:
      "Learn the fundamentals of robotics engineering and program your own robot to perform real-world tasks.",
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-100",
  },
  {
    emoji: "\uD83D\uDC0D",
    title: "Python Programming",
    description:
      "Master Python, the world's most popular programming language, through engaging, kid-friendly projects.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
  },
  {
    emoji: "\uD83E\uDDE0",
    title: "Understand Artificial Intelligence",
    description:
      "Discover how AI works, train your own simple machine learning models, and build smart applications.",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    border: "border-indigo-100",
  },
  {
    emoji: "\uD83D\uDCA1",
    title: "Problem-Solving & Critical Thinking",
    description:
      "Tackle real engineering challenges that sharpen logical thinking, creativity, and analytical skills.",
    color: "text-orange-600",
    bg: "bg-orange-50",
    border: "border-orange-100",
  },
  {
    emoji: "\uD83C\uDFAE",
    title: "Design & Build a Game with AI",
    description:
      "Apply everything you have learned to design and build your very own AI-powered game as the final project.",
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-100",
  },
  {
    emoji: "\uD83C\uDFC5",
    title: "Earn a Certificate of Completion",
    description:
      "Graduate with an industry-recognized KidRove certificate that boosts your academic portfolio.",
    color: "text-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-100",
  },
];

const LearningOutcomes = () => {
  return (
    <section id="outcomes" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-full px-4 py-1.5 mb-4">
            <span className="text-orange-500">✨</span>
            <span className="text-orange-600 text-sm font-semibold">Learning Outcomes</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-dark mb-3">
            What Your Child Will{" "}
            <span className="text-gradient">Master</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Practical, project-based learning designed to build real skills that last a lifetime.
          </p>
        </div>

        {/* Outcomes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {outcomes.map((item, i) => (
            <div
              key={item.title}
              className={`${item.bg} border ${item.border} rounded-2xl p-6 card-hover group`}
            >
              {/* Emoji icon */}
              <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {item.emoji}
              </div>

              {/* Check + Number */}
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-5 h-5 rounded-full ${item.color} bg-white border-2 border-current flex items-center justify-center flex-shrink-0`}>
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                  Skill {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className={`font-display font-bold text-lg ${item.color} mb-2`}>
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom banner */}
        <div className="mt-12 bg-gradient-to-r from-orange-400 to-orange-600 rounded-2xl p-8 text-white text-center">
          <div className="text-4xl mb-3">🎓</div>
          <h3 className="font-display font-bold text-2xl mb-2">
            Certificate of Completion
          </h3>
          <p className="text-orange-100 max-w-xl mx-auto">
            Every participant who completes the workshop receives a digitally verified
            KidRove certificate — a proud addition to any student portfolio!
          </p>
        </div>
      </div>
    </section>
  );
};

export default LearningOutcomes;
