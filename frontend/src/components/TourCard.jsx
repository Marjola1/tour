import React from 'react';
import { Star } from 'lucide-react';

const TourCard = ({ tour }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="relative">
        <img 
          src={tour.image} 
          alt={tour.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-4 left-4 bg-white bg-opacity-90 px-2 py-1 rounded">
          <div className="flex items-center space-x-1">
            <span className="text-sm font-semibold">{tour.rating}</span>
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          </div>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {tour.title}
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">
            ${tour.price}<span className="text-sm font-normal text-gray-600">/person</span>
          </span>
          <button className="bg-gray-900 text-white p-2 rounded-full hover:bg-gray-800 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TourCard;