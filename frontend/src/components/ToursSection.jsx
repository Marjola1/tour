// import React from 'react';
// import TourCard from './TourCard';

// const ToursSection = () => {
//   const tours = [
//     {
//       id: 1,
//       title: "Alone with nature",
//       price: 100,
//       rating: 5.0,
//       image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop"
//     },
//     {
//       id: 2,
//       title: "Jeep ride",
//       price: 200,
//       rating: 4.9,
//       image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop"
//     },
//     {
//       id: 3,
//       title: "Hiking tour",
//       price: 150,
//       rating: 5.0,
//       image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=400&h=300&fit=crop"
//     },
//     {
//       id: 4,
//       title: "Corners of the island",
//       price: 220,
//       rating: 4.8,
//       image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop"
//     }
//   ];

//   return (
//     <section className="py-16 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose your tour</h2>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {tours.map((tour) => (
//             <TourCard key={tour.id} tour={tour} />
//           ))}
//         </div>
//         <div className="text-center mt-12">
//           <button className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-full hover:border-gray-400 transition-colors">
//             See all
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ToursSection;
import React, { useState } from 'react';
import TourModal from './TourModal';

const ToursSection = () => {
  const [selectedTour, setSelectedTour] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 4 Tours me foto nga Unsplash
  const tours = [
    {
      id: 1,
      title: "Sete Cidades Lake",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=300&fit=crop",
      description: "Explore the stunning twin lakes in a volcanic crater",
      fullDescription: "Experience the breathtaking beauty of Sete Cidades, one of the most iconic locations in the Azores. This tour takes you to the rim of a massive volcanic crater where you'll witness the famous twin lakes - one blue and one green. The legend says these colors represent the tears of a princess and her lover who were forbidden to be together.",
      duration: "6 hours",
      price: "€45",
      difficulty: "Easy",
      groupSize: "Max 15 people",
      highlights: [
        "Visit the Vista do Rei viewpoint",
        "Walk around the crater rim",
        "Learn about local legends and geology",
        "Photography opportunities",
        "Traditional Azorean lunch included"
      ]
    },
    {
      id: 2,
      title: "Furnas Hot Springs",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500&h=300&fit=crop",
      description: "Relax in natural hot springs and volcanic cooking",
      fullDescription: "Discover the geothermal wonders of Furnas Valley, where you can relax in natural hot springs and witness the unique cooking method using volcanic heat. This tour combines relaxation, culture, and gastronomy in one unforgettable experience.",
      duration: "8 hours",
      price: "€55",
      difficulty: "Moderate",
      groupSize: "Max 12 people",
      highlights: [
        "Soak in Terra Nostra hot springs",
        "See the famous boiling mud pools",
        "Taste cozido cooked underground",
        "Visit Furnas Lake",
        "Explore the charming village"
      ]
    },
    {
      id: 3,
      title: "Lagoa do Fogo",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop",
      description: "Hike to the pristine Fire Lake in a nature reserve",
      fullDescription: "Journey to Lagoa do Fogo (Fire Lake), one of the most pristine and protected areas in the Azores. This challenging hike rewards you with spectacular views of a crystal-clear crater lake surrounded by endemic vegetation and dramatic volcanic landscapes.",
      duration: "7 hours",
      price: "€50",
      difficulty: "Challenging",
      groupSize: "Max 10 people",
      highlights: [
        "Hike through endemic vegetation",
        "Reach the crater rim viewpoint",
        "Swimming in pristine lake waters",
        "Learn about volcanic geology",
        "Wildlife spotting opportunities"
      ]
    },
    {
      id: 4,
      title: "Coastal Adventure",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500&h=300&fit=crop",
      description: "Explore dramatic coastlines and hidden beaches",
      fullDescription: "Discover the rugged beauty of the Azorean coastline on this adventure tour. From dramatic cliffs to hidden coves, from natural swimming pools to charming fishing villages, this tour showcases the diverse maritime landscapes of the islands.",
      duration: "5 hours",
      price: "€40",
      difficulty: "Easy",
      groupSize: "Max 20 people",
      highlights: [
        "Visit natural swimming pools",
        "Explore hidden beaches",
        "See dramatic coastal cliffs",
        "Traditional fishing villages",
        "Local seafood tasting"
      ]
    }
  ];

  const openModal = (tour) => {
    setSelectedTour(tour);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedTour(null);
    setIsModalOpen(false);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Our Tours</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tours.map((tour) => (
            <div 
              key={tour.id}
              className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transform hover:scale-105 transition-transform"
              onClick={() => openModal(tour)}
            >
              <img 
                src={tour.image} 
                alt={tour.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">{tour.title}</h3>
                <p className="text-gray-600 text-sm">{tour.description}</p>
                <div className="mt-2 flex justify-between items-center">
                  <span className="text-blue-600 font-semibold">{tour.price}</span>
                  <span className="text-gray-500 text-sm">{tour.duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <TourModal 
        tour={selectedTour}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </section>
  );
};

export default ToursSection;