import { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-purple to-brand-orange flex items-center justify-center shadow-lg">
            <span className="text-white font-display font-bold text-lg">K</span>
          </div>
          <span
            className={`font-display font-bold text-xl transition-colors ${
              scrolled ? 'text-brand-dark' : 'text-white'
            }`}
          >
            Kid<span className="text-brand-orange">Rove</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {['Details', 'Outcomes', 'FAQ', 'Register'].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item.toLowerCase())}
              className={`text-sm font-medium transition-colors hover:text-brand-orange ${
                scrolled ? 'text-gray-700' : 'text-white/90'
              }`}
            >
              {item}
            </button>
          ))}
          <button
            onClick={() => scrollTo('register')}
            className="bg-brand-orange hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 glow-btn"
          >
            Enroll Now
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className={`w-6 h-0.5 mb-1.5 transition-all ${scrolled ? 'bg-gray-800' : 'bg-white'}`}></div>
          <div className={`w-6 h-0.5 mb-1.5 transition-all ${scrolled ? 'bg-gray-800' : 'bg-white'}`}></div>
          <div className={`w-6 h-0.5 transition-all ${scrolled ? 'bg-gray-800' : 'bg-white'}`}></div>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-xl border-t border-gray-100 px-4 py-4 flex flex-col gap-3">
          {['Details', 'Outcomes', 'FAQ', 'Register'].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item.toLowerCase())}
              className="text-gray-700 font-medium text-left py-2 hover:text-brand-purple transition-colors"
            >
              {item}
            </button>
          ))}
          <button
            onClick={() => scrollTo('register')}
            className="mt-2 bg-brand-orange text-white py-2.5 rounded-full font-semibold glow-btn"
          >
            Enroll Now
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
