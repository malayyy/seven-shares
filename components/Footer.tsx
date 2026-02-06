
import React from 'react';
import { MapPin, Phone, Mail, Instagram, Twitter, Linkedin, Waves } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-gray-950 pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Waves className="text-amber-500 w-6 h-6" />
              <h3 className="text-2xl font-display font-bold tracking-tighter uppercase">
                Seven<span className="text-amber-500">Shores</span>
              </h3>
            </div>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Leading the way in Computer Systems and Software Designing across the UAE. We craft boutique digital ecosystems for modern enterprises.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-3 glass rounded-xl hover:bg-amber-500 hover:text-black transition-all"><Instagram size={20} /></a>
              <a href="#" className="p-3 glass rounded-xl hover:bg-amber-500 hover:text-black transition-all"><Twitter size={20} /></a>
              <a href="#" className="p-3 glass rounded-xl hover:bg-amber-500 hover:text-black transition-all"><Linkedin size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-6">Connect</h4>
            <div className="space-y-4 text-gray-400">
              <div className="flex items-start gap-3">
                <MapPin className="text-amber-500 w-5 h-5 flex-shrink-0 mt-1" />
                <span className="text-sm">Business Centre, Sharjah Publishing City Free Zone, Sharjah, United Arab Emirates</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="text-amber-500 w-5 h-5 flex-shrink-0" />
                <span className="text-sm">+971 56 194 9059</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-amber-500 w-5 h-5 flex-shrink-0" />
                <span className="text-sm break-all">Sevenshoresitsolutionsfze@outlook.com</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-6">Expertise</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Computer Systems Design</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Custom Software Development</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Enterprise Integration</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">UAE Tech Compliance</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-6">Careers</h4>
            <p className="text-sm text-gray-400 mb-4">Join our growing team in Sharjah. Send your CV to our HR department.</p>
            <a 
              href="mailto:Sevenshoresitsolutionsfze@outlook.com"
              className="inline-block bg-amber-500/10 border border-amber-500/20 text-amber-500 font-bold px-6 py-3 rounded-xl hover:bg-amber-500 hover:text-black transition-all w-full text-center"
            >
              Apply Now
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Seven Shores IT Solutions FZE. Primary Business Activity: Computer Systems and Software Designing.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
