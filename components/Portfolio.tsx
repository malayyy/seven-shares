
import React from 'react';
import { ProjectItem } from '../types';

const PROJECTS: ProjectItem[] = [
  {
    title: "Burj Logistics Hub",
    category: "Cloud Migration",
    image: "https://picsum.photos/seed/dubai1/800/600"
  },
  {
    title: "Palm AI Concierge",
    category: "AI / ML",
    image: "https://picsum.photos/seed/dubai2/800/600"
  },
  {
    title: "Marina Fintech App",
    category: "Custom Software",
    image: "https://picsum.photos/seed/dubai3/800/600"
  },
  {
    title: "Dubai Health Guard",
    category: "Cyber Security",
    image: "https://picsum.photos/seed/dubai4/800/600"
  }
];

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="mb-8 md:mb-0">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Masterpieces</h2>
            <div className="w-20 h-1 bg-amber-500 mb-6"></div>
            <p className="text-gray-400 max-w-lg">
              A glimpse into the digital transformations we've spearheaded for market leaders across the UAE.
            </p>
          </div>
          <button className="text-amber-500 font-bold border-b border-amber-500/50 pb-1 hover:text-amber-400 transition-colors">
            View All Projects
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {PROJECTS.map((project, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-[2rem] aspect-video">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-amber-500 text-sm font-bold uppercase tracking-widest mb-2">{project.category}</span>
                <h3 className="text-3xl font-display font-bold text-white">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
