
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import AIChat from './components/AIChat';
import Footer from './components/Footer';

const App: React.FC = () => {
  useEffect(() => {
    // Basic smooth scroll implementation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (href) {
          const target = document.querySelector(href);
          target?.scrollIntoView({
            behavior: 'smooth'
          });
        }
      });
    });
  }, []);

  return (
    <div className="min-h-screen selection:bg-amber-500/30 selection:text-amber-500">
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      
      {/* Decorative Section */}
      <section className="py-24 glass mx-6 md:mx-20 my-20 rounded-[3rem] border border-amber-500/10 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-amber-500/5 to-transparent pointer-events-none"></div>
        <div className="relative z-10 px-6">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">Ready to Elevate Your Business?</h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Join the ranks of Dubai's elite enterprises by integrating future-proof technology today.
          </p>
          <button className="bg-white text-black font-bold px-12 py-5 rounded-full text-xl hover:bg-amber-500 transition-all hover:scale-105 shadow-xl shadow-amber-500/20">
            Consult Our Experts
          </button>
        </div>
      </section>

      <Footer />
      <AIChat />
    </div>
  );
};

export default App;
