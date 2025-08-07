import React from 'react';
import { DivideIcon as LucideIcon, CheckCircle } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon: Icon, title, description, features }) => {
  return (
    <div className="group bg-white rounded-xl border border-gray-200 p-8 hover:shadow-xl hover:border-blue-200 transition-all duration-300 transform hover:-translate-y-2">
      <div className="mb-6">
        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors duration-300">
          <Icon size={24} className="text-blue-600 group-hover:text-white transition-colors duration-300" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 mb-6">{description}</p>
      </div>
      <ul className="space-y-2">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center text-sm text-gray-600">
            <CheckCircle size={16} className="text-green-500 mr-2 flex-shrink-0" />
            {feature}
          </li>
        ))}
      </ul>
      <button className="mt-6 w-full bg-gray-50 hover:bg-blue-50 text-gray-700 hover:text-blue-600 py-2 px-4 rounded-lg font-medium transition-colors duration-200 group-hover:bg-blue-600 group-hover:text-white">
        Learn More
      </button>
    </div>
  );
};

export default ServiceCard;