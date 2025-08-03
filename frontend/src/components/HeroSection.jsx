// import React from 'react';
// import heroImage from '../assets/azores.jpg';

// const HeroSection = () => {
//   return (
//     <section className="relative h-96 bg-cover bg-center" style={{
//       backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${heroImage})`
//     }}>
//       <div className="absolute inset-0 flex items-center justify-center">
//         <div className="text-center text-white max-w-4xl mx-auto px-4">
//           <h1 className="text-5xl md:text-6xl font-bold mb-4">
//             Explore the sights<br />of the Azores
//           </h1>
//           <p className="text-xl mb-8">A place where nature and adventure unite</p>
//           <button className="bg-white text-gray-900 px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors">
//             Book now
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;
import React from 'react';
import heroImage from '../assets/azores.jpg';

const HeroSection = () => {
 return (
   <section className="relative h-screen bg-cover bg-center" style={{
     backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${heroImage})`
   }}>
     <div className="absolute inset-0 flex items-center justify-center">
       <div className="text-center text-white max-w-4xl mx-auto px-4">
         <h1 className="text-5xl md:text-6xl font-bold mb-4">
           Explore the sights<br />of the Azores
         </h1>
         <p className="text-xl mb-8">A place where nature and adventure unite</p>
         <button className="bg-white text-gray-900 px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors">
           <a href="#about-us">About us</a>
           Book now
         </button>
       </div>
     </div>
   </section>
 );
};

export default HeroSection;