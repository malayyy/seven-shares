
import React, { useState, useEffect } from 'react';
import { Menu, X, Waves } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-4 shadow-2xl' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Waves className="text-amber-500 w-8 h-8" />
          <div className="flex flex-col leading-none">
            <span className="text-xl md:text-2xl font-bold tracking-tighter uppercase font-display">
              Seven<span className="text-amber-500">Shores</span>
            </span>
            <span className="text-[10px] tracking-[0.2em] text-gray-400 uppercase font-medium">IT Solutions FZE</span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#" className="hover:text-amber-500 transition-colors font-medium">Home</a>
          <a href="#services" className="hover:text-amber-500 transition-colors font-medium">Services</a>
          <a href="#portfolio" className="hover:text-amber-500 transition-colors font-medium">Portfolio</a>
          <a href="#contact" className="hover:text-amber-500 transition-colors font-medium">Contact</a>
          <button className="bg-amber-500 hover:bg-amber-600 text-black font-bold py-2 px-6 rounded-full transition-transform transform hover:scale-105">
            Get a Quote
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-gray-950 absolute top-full left-0 w-full p-6 border-b border-white/10 flex flex-col space-y-4">
          <a href="#" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
          <a href="#portfolio" onClick={() => setMobileMenuOpen(false)}>Portfolio</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          <button className="bg-amber-500 text-black font-bold py-3 rounded-xl">Get a Quote</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
