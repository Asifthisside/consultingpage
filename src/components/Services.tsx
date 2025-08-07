import React from 'react';
import ServiceCard from './ServiceCard';
import { TrendingUp, Settings, Users, BarChart3, Shield, Smartphone } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: TrendingUp,
      title: 'Strategy Consulting',
      description: 'Develop comprehensive business strategies that drive growth and competitive advantage in your market.',
      features: ['Market Analysis', 'Growth Planning', 'Competitive Intelligence', 'Strategic Roadmaps']
    },
    {
      icon: Settings,
      title: 'Operations Optimization',
      description: 'Streamline processes, reduce costs, and improve efficiency across all business operations.',
      features: ['Process Improvement', 'Cost Reduction', 'Workflow Automation', 'Performance Metrics']
    },
    {
      icon: Smartphone,
      title: 'Digital Transformation',
      description: 'Navigate the digital landscape with modern technology solutions and digital-first strategies.',
      features: ['Technology Integration', 'Digital Strategy', 'System Migration', 'Change Management']
    },
    {
      icon: Users,
      title: 'Organizational Development',
      description: 'Build strong teams, improve culture, and develop leadership capabilities for sustained success.',
      features: ['Team Building', 'Leadership Development', 'Culture Enhancement', 'Change Leadership']
    },
    {
      icon: BarChart3,
      title: 'Financial Advisory',
      description: 'Optimize financial performance with expert analysis, planning, and strategic financial guidance.',
      features: ['Financial Planning', 'Cash Flow Analysis', 'Investment Strategy', 'Risk Management']
    },
    {
      icon: Shield,
      title: 'Risk Management',
      description: 'Identify, assess, and mitigate business risks to protect and secure your organization.',
      features: ['Risk Assessment', 'Compliance Auditing', 'Security Planning', 'Crisis Management']
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Consulting Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer comprehensive consulting solutions tailored to your business needs, from strategy development to operational excellence.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;