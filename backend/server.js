const express = require("express");
const cors = require("cors");
const app = express();
const path = require("path");

// Përdorimi i CORS për të lejuar kërkesa nga frontend
app.use(cors());

// Përdorimi i public folder për të shërbyer imazhet
app.use(express.static(path.join(__dirname, 'public')));

// Shembuj të dhënash për turizmin
const tours = [
  {
    id: 1,
    title: "Alone with nature",
    price: "$59 / person",
    rating: "4.6",
    description: "A wonderful nature experience where you can disconnect from the world and enjoy breathtaking views of the mountains.",
    duration: "6 hours",
    location: "Mountain Range",
    departureTime: "08:00 AM",
    breakTime: "12:00 PM",
    arrivalTime: "03:00 PM",
    bookingConditions: "Non-refundable after booking",
    gallery: ["/images/tr1.jpg", "/images/tr2.jpg", "/images/tr3.jpg"],
    activities: ["Hiking", "Picnic", "Photography"],
    purpose: "Escape the city and enjoy peace and serenity in nature.",
    guide: "Marjola",
    img: "/images/tr6.jpg"
  },
  {
    id: 2,
    title: "Jeep ride",
    price: "$99 / person",
    rating: "4.9",
    description: "A thrilling jeep ride through rugged landscapes, exploring hidden areas of the island.",
    duration: "4 hours",
    location: "Island Coastline",
    departureTime: "09:00 AM",
    breakTime: "01:00 PM",
    arrivalTime: "01:00 PM",
    bookingConditions: "Pre-booking required",
    gallery: ["/images/tr4.jpg", "/images/tr5.jpg", "/images/tr6.jpg"],
    activities: ["Jeep Ride", "Coastal Exploration"],
    purpose: "Adventure seekers will love this jeep ride exploring the island's most scenic areas.",
    guide: "Olaa",
    img: "/images/tr5.jpg"
  },
  {
    id: 3,
    title: "Hiking tour",
    price: "$119 / person",
    rating: "4.0",
    description: "A guided hike through the beautiful mountain trails, with stops at amazing viewpoints.",
    duration: "8 hours",
    location: "Mountain Trail",
    departureTime: "07:00 AM",
    breakTime: "11:00 AM",
    arrivalTime: "03:30 PM",
    bookingConditions: "Cancellation allowed up to 24 hours before tour",
    gallery: ["/images/tr7.jpg", "/images/tr8.jpg", "/images/tr9.jpg"],
    activities: ["Hiking", "Mountain Views", "Photography"],
    purpose: "Enjoy nature and fitness on this hiking adventure.",
    guide: "Enes",
    img: "/images/tr7.jpg"
  },
  {
    id: 4,
    title: "Corners of the island",
    price: "$220 / person",
    rating: "5.0",
    description: "Explore the hidden corners of the island with a private tour that takes you to secret beaches and untouched landscapes.",
    duration: "10 hours",
    location: "Island's Remote Corners",
    departureTime: "08:00 AM",
    breakTime: "02:00 PM",
    arrivalTime: "06:00 PM",
    bookingConditions: "No cancellations, full payment required in advance",
    gallery: ["/images/tr10.jpg", "/images/tr11.jpg", "/images/tr12.jpg"],
    activities: ["Sightseeing", "Beach Exploration", "Photography"],
    purpose: "Discover the island's best-kept secrets, far from the usual tourist spots.",
    guide: "Sarah ",
    img: "/images/tr10.png"
  }
];

// Endpoint për të marrë informacionin për një tur
app.get("/api/tours", (req, res) => {
  res.json(tours); // Kthehet lista e turizmit
});

// Endpoint për të marrë informacionin për një tur të veçantë
app.get("/api/tours/:id", (req, res) => {
  const tour = tours.find((t) => t.id === parseInt(req.params.id));
  if (!tour) {
    return res.status(404).send("Tour not found");
  }
  res.json(tour); // Kthehet objekti i turit
});

// Serveri dëgjon në portin 5000
app.listen(5000, () => {
  console.log("Server is running on http://localhost:5000");
});
