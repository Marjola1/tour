import React from 'react';

const TourModal = ({ tour, isOpen, onClose }) => {
  if (!isOpen || !tour) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">{tour.title}</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Image */}
          <img 
            src={tour.image} 
            alt={tour.title}
            className="w-full h-64 object-cover rounded-lg mb-4"
          />

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Description</h3>
            <p className="text-gray-600 leading-relaxed">
              {tour.fullDescription || tour.description}
            </p>
          </div>

          {/* Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <h4 className="font-semibold text-gray-800">Duration</h4>
              <p className="text-gray-600">{tour.duration || 'Full Day'}</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">Price</h4>
              <p className="text-gray-600">{tour.price || 'Contact for pricing'}</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">Difficulty</h4>
              <p className="text-gray-600">{tour.difficulty || 'Moderate'}</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">Group Size</h4>
              <p className="text-gray-600">{tour.groupSize || 'Max 12 people'}</p>
            </div>
          </div>

          {/* Highlights */}
          {tour.highlights && (
            <div className="mb-6">
              <h4 className="font-semibold text-gray-800 mb-2">Highlights</h4>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                {tour.highlights.map((highlight, index) => (
                  <li key={index}>{highlight}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Book Now
            </button>
            <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors">
              Ask Question
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourModal;