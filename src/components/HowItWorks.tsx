import React from 'react';
import { MessageCircle, FileText, Users, TrendingUp } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      step: 1,
      icon: MessageCircle,
      title: 'Initial Consultation',
      description: 'We start with a comprehensive discussion to understand your business challenges, goals, and current situation.'
    },
    {
      step: 2,
      icon: FileText,
      title: 'Assessment & Analysis',
      description: 'Our experts conduct thorough analysis of your business processes, market position, and growth opportunities.'
    },
    {
      step: 3,
      icon: Users,
      title: 'Strategy Development',
      description: 'We develop customized strategies and action plans tailored specifically to your business objectives.'
    },
    {
      step: 4,
      icon: TrendingUp,
      title: 'Implementation & Results',
      description: 'We guide you through implementation and provide ongoing support to ensure measurable results.'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our proven consultation process ensures you get the right solutions for your business challenges.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative text-center">
              <div className="mb-6">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
                  <step.icon size={24} className="text-white" />
                </div>
                <div className="absolute top-8 left-1/2 w-full h-0.5 bg-blue-200 -translate-x-1/2 hidden lg:block">
                  <div 
                    className="h-full bg-blue-600 transition-all duration-1000"
                    style={{ width: index < steps.length - 1 ? '100%' : '0%' }}
                  />
                </div>
              </div>
              <div className="mb-2">
                <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold mb-3">
                  Step {step.step}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;