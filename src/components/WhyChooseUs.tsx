import React from 'react';
import { Award, Clock, Target, Users2, Globe, Lightbulb } from 'lucide-react';

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: Award,
      title: 'Proven Expertise',
      description: 'Over 15 years of experience helping businesses achieve their goals with measurable results.'
    },
    {
      icon: Clock,
      title: 'Fast Turnaround',
      description: 'Quick response times and efficient project delivery without compromising on quality.'
    },
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'We focus on delivering tangible outcomes that directly impact your bottom line.'
    },
    {
      icon: Users2,
      title: 'Dedicated Team',
      description: 'Work with experienced consultants who are committed to your success.'
    },
    {
      icon: Globe,
      title: 'Global Perspective',
      description: 'Leverage insights from international markets and best practices worldwide.'
    },
    {
      icon: Lightbulb,
      title: 'Innovative Solutions',
      description: 'Creative problem-solving approaches that set you apart from the competition.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose ConsultPro
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We deliver exceptional consulting services that drive real business transformation and sustainable growth.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center p-6 rounded-lg hover:bg-gray-50 transition-colors duration-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <benefit.icon size={24} className="text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;