
import React from 'react';
import { Cloud, ShieldCheck, Cpu, Code, BarChart3, Globe } from 'lucide-react';
import { ServiceItem } from '../types';

const SERVICES: ServiceItem[] = [
  {
    id: '1',
    title: 'Cloud Infrastructure',
    description: 'Scalable AWS, Azure & GCP solutions tailored for high-growth enterprises in the Middle East.',
    icon: <Cloud className="w-10 h-10 text-amber-500" />
  },
  {
    id: '2',
    title: 'Cyber Security',
    description: 'Enterprise-grade protection, continuous monitoring, and compliance for Dubai businesses.',
    icon: <ShieldCheck className="w-10 h-10 text-amber-500" />
  },
  {
    id: '3',
    title: 'AI & Machine Learning',
    description: 'Custom LLMs, predictive analytics, and automated workflows to revolutionize your operations.',
    icon: <Cpu className="w-10 h-10 text-amber-500" />
  },
  {
    id: '4',
    title: 'Custom Software',
    description: 'Robust web and mobile applications built with the latest frameworks and performance in mind.',
    icon: <Code className="w-10 h-10 text-amber-500" />
  },
  {
    id: '5',
    title: 'Data Analytics',
    description: 'Transform your data into actionable business intelligence with our advanced dashboarding solutions.',
    icon: <BarChart3 className="w-10 h-10 text-amber-500" />
  },
  {
    id: '6',
    title: 'Digital Transformation',
    description: 'Complete overhaul of legacy systems into modern, agile, and cost-effective digital ecosystems.',
    icon: <Globe className="w-10 h-10 text-amber-500" />
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-gray-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Our Expertise</h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We don't just solve problems; we engineer opportunities. Our suite of services is designed to push the boundaries of what's possible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="glass p-10 rounded-3xl border border-white/5 hover:border-amber-500/30 transition-all group cursor-default"
            >
              <div className="mb-6 transform group-hover:scale-110 transition-transform inline-block">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
