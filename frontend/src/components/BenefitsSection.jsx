import React from 'react';
import { MapPin, Calendar, Star, Users } from 'lucide-react';
import BenefitCard from './BenefitCard';

const BenefitsSection = () => {
  const benefits = [
    {
      icon: <MapPin className="w-8 h-8 text-blue-600" />,
      title: "Airport pickup",
      description: "We pick you direct from the airport to the hotel"
    },
    {
      icon: <Calendar className="w-8 h-8 text-blue-600" />,
      title: "Easy booking",
      description: "Quick and easy booking of tours for upcoming dates"
    },
    {
      icon: <Star className="w-8 h-8 text-blue-600" />,
      title: "Best tour guide",
      description: "Our best tour guide is ready to guide your trip"
    },
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: "Lots of promise",
      description: "Various promising views and drawings of tours"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-gray-600 text-lg">Try variety of benefits when using our services</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <BenefitCard 
              key={index}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;