const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-purple to-brand-orange flex items-center justify-center">
                <span className="text-white font-display font-bold text-lg">K</span>
              </div>
              <span className="font-display font-bold text-xl">
                Kid<span className="text-brand-orange">Rove</span>
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Empowering the next generation of innovators through engaging, hands-on tech education for kids aged 5–18.
            </p>
            <div className="flex gap-3 mt-5">
              {['🌐', '📘', '🐦', '📸'].map((icon, i) => (
                <button key={i} className="w-9 h-9 glass rounded-lg flex items-center justify-center text-sm hover:bg-white/20 transition-colors">
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">
              Workshop
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Workshop Details', id: 'details' },
                { label: 'Learning Outcomes', id: 'outcomes' },
                { label: 'FAQs', id: 'faq' },
                { label: 'Register Now', id: 'register' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-white/70 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <span>📧</span>
                <a href="mailto:support@kidrove.com" className="hover:text-white transition-colors">
                  support@kidrove.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <a href="tel:+919876543210" className="hover:text-white transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>🌐</span>
                <a href="https://www.kidrove.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  www.kidrove.com
                </a>
              </li>
            </ul>

            <div className="mt-5 bg-white/5 border border-white/10 rounded-xl p-4 text-sm">
              <div className="text-white/50 text-xs mb-1">Workshop Starts</div>
              <div className="font-display font-bold text-orange-400 text-lg">15 July 2026</div>
              <div className="text-white/60 text-xs mt-0.5">Registration closes 10 July 2026</div>
            </div>
          </div>
        </div>

        <div className="section-divider mb-8"></div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-white/40 text-sm">
          <p>© 2026 KidRove. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white/70 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/70 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white/70 transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
