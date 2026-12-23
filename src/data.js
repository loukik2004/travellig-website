export const SEED = {
  packages: [
    {
      id: 'pkg-goa',
      title: 'Goa Beach & Nightlife Escape',
      location: 'Goa, India',
      category: 'Beach',
      duration: '4 Days / 3 Nights',
      price: 14999,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
      summary: 'Sun-kissed beaches, water sports at Baga, and heritage walks in Old Goa.',
      inclusions: ['3-Star Beach Resort', 'Daily Breakfast', 'Airport Transfers', 'North & South Goa Tour'],
      itinerary: [
        'Day 1: Arrival in Goa, hotel check-in, evening leisure at Calangute Beach.',
        'Day 2: North Goa sightseeing — Fort Aguada, Baga & Anjuna Beach water sports.',
        'Day 3: South Goa heritage — Basilica of Bom Jesus, Miramar Beach & Mandovi River Cruise.',
        'Day 4: Morning shopping at Panjim market & departure.'
      ]
    },
    {
      id: 'pkg-manali',
      title: 'Manali & Solang Snow Retreat',
      location: 'Manali, India',
      category: 'Mountain',
      duration: '5 Days / 4 Nights',
      price: 18500,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
      summary: 'Snowy peaks, Solang Valley adventure sports, and cozy riverside stays.',
      inclusions: ['Mountain View Hotel', 'Breakfast & Dinner', 'Volvo Transfers', 'Solang Valley Excursion'],
      itinerary: [
        'Day 1: Arrival in Manali, check-in and Mall Road evening stroll.',
        'Day 2: Hadimba Temple, Vashisht Hot Springs & Tibetan Monastery.',
        'Day 3: Full-day Solang Valley excursion (paragliding & snow activities).',
        'Day 4: Kullu & Naggar Castle day trip.',
        'Day 5: Check-out and return journey.'
      ]
    },
    {
      id: 'pkg-jaipur',
      title: 'Royal Jaipur Heritage Trail',
      location: 'Jaipur, India',
      category: 'Heritage',
      duration: '3 Days / 2 Nights',
      price: 11999,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80',
      summary: 'Explore majestic Amber Fort, Hawa Mahal, and vibrant Rajasthani bazaars.',
      inclusions: ['Heritage Haveli Stay', 'Daily Breakfast', 'AC Cab Sightseeing', 'Chokhi Dhani Dinner'],
      itinerary: [
        'Day 1: Arrival, Birla Mandir & traditional dinner at Chokhi Dhani.',
        'Day 2: Amber Fort, Jal Mahal, City Palace, Jantar Mantar & Hawa Mahal.',
        'Day 3: Johari Bazaar shopping & departure.'
      ]
    },
    {
      id: 'pkg-kerala',
      title: 'Kerala Backwaters & Munnar',
      location: 'Kerala, India',
      category: 'Nature',
      duration: '5 Days / 4 Nights',
      price: 22999,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
      summary: 'Misty tea gardens of Munnar paired with an overnight Alleppey houseboat.',
      inclusions: ['Tea Estate Resort', '1 Night Houseboat', 'All Meals on Houseboat', 'Private Cab'],
      itinerary: [
        'Day 1: Kochi arrival, drive to Munnar via Cheeyappara Waterfalls.',
        'Day 2: Munnar Tea Museum, Mattupetty Dam & Eravikulam National Park.',
        'Day 3: Drive to Thekkady, Periyar Lake boat ride.',
        'Day 4: Alleppey houseboat check-in and backwater cruise.',
        'Day 5: Disembark and Kochi airport drop.'
      ]
    },
    {
      id: 'pkg-bali',
      title: 'Bali Island & Ubud Bliss',
      location: 'Bali, Indonesia',
      category: 'International',
      duration: '6 Days / 5 Nights',
      price: 49999,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
      summary: 'Ubud rice terraces, Nusa Penida island tour, and cliffside Uluwatu sunsets.',
      inclusions: ['4-Star Resort', 'Daily Breakfast', 'Nusa Penida Ferry', 'Airport Transfers'],
      itinerary: [
        'Day 1: Arrival in Denpasar, Kuta hotel check-in.',
        'Day 2: Kintamani Volcano, Tegallalang Rice Terrace & Ubud Swing.',
        'Day 3: Full-day Nusa Penida West Island tour.',
        'Day 4: Water sports at Tanjung Benoa & Uluwatu Temple sunset.',
        'Day 5: Leisure day in Seminyak.',
        'Day 6: Departure.'
      ]
    },
    {
      id: 'pkg-dubai',
      title: 'Dubai Skyline & Desert Safari',
      location: 'Dubai, UAE',
      category: 'International',
      duration: '5 Days / 4 Nights',
      price: 54999,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
      summary: 'Burj Khalifa views, Dubai Marina cruise, and thrilling red-dune desert safari.',
      inclusions: ['4-Star Downtown Hotel', 'Burj Khalifa 124th Floor', 'Desert Safari + BBQ', 'Marina Dhow Cruise'],
      itinerary: [
        'Day 1: Dubai arrival & Marina Dhow Cruise dinner.',
        'Day 2: Half-day Dubai City Tour & Burj Khalifa At The Top.',
        'Day 3: Afternoon Desert Safari with dune bashing & BBQ dinner.',
        'Day 4: Dubai Mall, Aquarium & Miracle Garden.',
        'Day 5: Gold Souk shopping & departure.'
      ]
    }
  ],
  hotels: [
    { id: 'htl-1', name: 'SeaBreeze Resort Goa', city: 'Goa', pricePerNight: 3800, rating: 4.6 },
    { id: 'htl-2', name: 'SnowPeak Lodge Manali', city: 'Manali', pricePerNight: 4200, rating: 4.7 },
    { id: 'htl-3', name: 'Grand Haveli Jaipur', city: 'Jaipur', pricePerNight: 3200, rating: 4.5 },
    { id: 'htl-4', name: 'Marina Grand Dubai', city: 'Dubai', pricePerNight: 8900, rating: 4.8 }
  ],
  flights: [
    { id: 'flt-101', airline: 'IndiGo 6E-204', from: 'Delhi', to: 'Goa', depart: '07:15', duration: '2h 35m', price: 4850 },
    { id: 'flt-102', airline: 'Air India AI-805', from: 'Mumbai', to: 'Delhi', depart: '10:30', duration: '2h 10m', price: 5200 },
    { id: 'flt-103', airline: 'Vistara UK-941', from: 'Bengaluru', to: 'Jaipur', depart: '14:00', duration: '2h 40m', price: 5600 },
    { id: 'flt-104', airline: 'Emirates EK-501', from: 'Mumbai', to: 'Dubai', depart: '19:45', duration: '3h 15m', price: 18500 }
  ],
  reviews: [
    { id: 'rev-1', name: 'Aarav Sharma', destination: 'Goa Beach & Nightlife Escape', rating: 5, comment: 'Seamless hotel check-in and amazing water sports. Worth every rupee!' },
    { id: 'rev-2', name: 'Priya Nair', destination: 'Kerala Backwaters & Munnar', rating: 5, comment: 'The Alleppey houseboat experience was unforgettable. Great itinerary.' },
    { id: 'rev-3', name: 'Rohan Mehta', destination: 'Dubai Skyline & Desert Safari', rating: 4, comment: 'Desert safari and Burj Khalifa tickets were well coordinated.' }
  ],
  gallery: [
    { title: 'Goa Sunset Coast', url: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80' },
    { title: 'Manali Pine Valleys', url: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80' },
    { title: 'Jaipur Amber Fort', url: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80' },
    { title: 'Kerala Backwaters', url: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80' },
    { title: 'Bali Rice Terraces', url: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80' },
    { title: 'Dubai Marina Skyline', url: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80' }
  ]
};

export const formatINR = (amount) => '₹' + Number(amount || 0).toLocaleString('en-IN');
