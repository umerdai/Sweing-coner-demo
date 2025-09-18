import React, { useState } from 'react';
import { MapPin, Phone, Clock, Navigation, MessageCircle } from 'lucide-react';

interface Branch {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  phone: string;
  whatsapp: string;
  hours: {
    [key: string]: string;
  };
  services: string[];
  image: string;
  isOpen: boolean;
}

const branches: Branch[] = [
  {
    id: '1',
    name: 'Bay Avenue Branch',
    address: 'Bay Avenue at Business Bay, The Executive Towers, Dubai',
    lat: 25.1850,
    lng: 55.2740,
    phone: '+971 56 949 8588',
    whatsapp: '+971569498588',
    hours: {
      'Monday': '9:00 AM - 9:00 PM',
      'Tuesday': '9:00 AM - 9:00 PM',
      'Wednesday': '9:00 AM - 9:00 PM',
      'Thursday': '9:00 AM - 9:00 PM',
      'Friday': '2:00 PM - 9:00 PM',
      'Saturday': '9:00 AM - 9:00 PM',
      'Sunday': '9:00 AM - 9:00 PM'
    },
    services: ['Custom Tailoring', 'Alterations', 'Bridal Wear', 'Evening Wear'],
    image: 'https://images.pexels.com/photos/1884584/pexels-photo-1884584.jpeg?auto=compress&cs=tinysrgb&w=800',
    isOpen: true
  },
  {
    id: '2',
    name: 'Palm Jumeirah Branch',
    address: 'Building 3, Golden Mile 1, Palm Jumeirah, Dubai',
    lat: 25.1120,
    lng: 55.1390,
    phone: '+971 55 240 1058',
    whatsapp: '+971552401058',
    hours: {
      'Monday': '10:00 AM - 8:00 PM',
      'Tuesday': '10:00 AM - 8:00 PM',
      'Wednesday': '10:00 AM - 8:00 PM',
      'Thursday': '10:00 AM - 8:00 PM',
      'Friday': '2:00 PM - 8:00 PM',
      'Saturday': '10:00 AM - 8:00 PM',
      'Sunday': '10:00 AM - 8:00 PM'
    },
    services: ['Custom Tailoring', 'Alterations', 'Luxury Wear', 'Home Decor'],
    image: 'https://images.pexels.com/photos/1884583/pexels-photo-1884583.jpeg?auto=compress&cs=tinysrgb&w=800',
    isOpen: true
  },
  {
    id: '3',
    name: 'Greens Branch',
    address: 'Panorama at the Views, Greens, Next to Regent International School, First Al Khail Road, Dubai',
    lat: 25.0950,
    lng: 55.1710,
    phone: '+971 52 114 7263',
    whatsapp: '+971521147263',
    hours: {
      'Monday': '9:00 AM - 9:00 PM',
      'Tuesday': '9:00 AM - 9:00 PM',
      'Wednesday': '9:00 AM - 9:00 PM',
      'Thursday': '9:00 AM - 9:00 PM',
      'Friday': '2:00 PM - 9:00 PM',
      'Saturday': '9:00 AM - 9:00 PM',
      'Sunday': '9:00 AM - 9:00 PM'
    },
    services: ['Custom Tailoring', 'Alterations', 'School Uniforms', 'Corporate Wear'],
    image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800',
    isOpen: true
  },
  {
    id: '4',
    name: 'DIFC Branch',
    address: 'Building 2, Podium Level, Next to Bateel Cafe, DIFC, Dubai',
    lat: 25.2090,
    lng: 55.2790,
    phone: '+971 52 683 1974',
    whatsapp: '+971526831974',
    hours: {
      'Monday': '8:00 AM - 8:00 PM',
      'Tuesday': '8:00 AM - 8:00 PM',
      'Wednesday': '8:00 AM - 8:00 PM',
      'Thursday': '8:00 AM - 8:00 PM',
      'Friday': '2:00 PM - 8:00 PM',
      'Saturday': '9:00 AM - 6:00 PM',
      'Sunday': '9:00 AM - 6:00 PM'
    },
    services: ['Bespoke Tailoring', 'Executive Wear', 'Luxury Alterations', 'Business Attire'],
    image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
    isOpen: true
  },
  {
    id: '5',
    name: 'Dubai Marina Branch',
    address: 'Marina Walk, Adjacent to Starbucks, Dubai Marina, Dubai',
    lat: 25.0780,
    lng: 55.1400,
    phone: '+971 52 114 7268',
    whatsapp: '+971521147268',
    hours: {
      'Monday': '10:00 AM - 10:00 PM',
      'Tuesday': '10:00 AM - 10:00 PM',
      'Wednesday': '10:00 AM - 10:00 PM',
      'Thursday': '10:00 AM - 10:00 PM',
      'Friday': '2:00 PM - 10:00 PM',
      'Saturday': '10:00 AM - 10:00 PM',
      'Sunday': '10:00 AM - 10:00 PM'
    },
    services: ['Custom Tailoring', 'Evening Wear', 'Casual Wear', 'Alterations'],
    image: 'https://images.pexels.com/photos/1884584/pexels-photo-1884584.jpeg?auto=compress&cs=tinysrgb&w=800',
    isOpen: true
  },
  {
    id: '6',
    name: 'Khalifa City Branch (Abu Dhabi)',
    address: 'LG Floor, Next to Lulu Hypermarket, Forsan Central Mall, Abu Dhabi',
    lat: 24.4180,
    lng: 54.4700,
    phone: '+971 52 760 0902',
    whatsapp: '+971527600902',
    hours: {
      'Monday': '9:00 AM - 10:00 PM',
      'Tuesday': '9:00 AM - 10:00 PM',
      'Wednesday': '9:00 AM - 10:00 PM',
      'Thursday': '9:00 AM - 10:00 PM',
      'Friday': '2:00 PM - 10:00 PM',
      'Saturday': '9:00 AM - 10:00 PM',
      'Sunday': '9:00 AM - 10:00 PM'
    },
    services: ['Custom Tailoring', 'Traditional Wear', 'Modern Fashion', 'Alterations'],
    image: 'https://images.pexels.com/photos/1884583/pexels-photo-1884583.jpeg?auto=compress&cs=tinysrgb&w=800',
    isOpen: true
  },
  {
    id: '7',
    name: 'Layan Branch',
    address: 'Spinneys Community Centre, Next to Al Waha Villas, Dubai',
    lat: 25.0980,
    lng: 55.1710,
    phone: '+971 52 683 1925',
    whatsapp: '+971526831925',
    hours: {
      'Monday': '9:00 AM - 9:00 PM',
      'Tuesday': '9:00 AM - 9:00 PM',
      'Wednesday': '9:00 AM - 9:00 PM',
      'Thursday': '9:00 AM - 9:00 PM',
      'Friday': '2:00 PM - 9:00 PM',
      'Saturday': '9:00 AM - 9:00 PM',
      'Sunday': '9:00 AM - 9:00 PM'
    },
    services: ['Custom Tailoring', 'Family Wear', 'Alterations', 'Repairs'],
    image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800',
    isOpen: true
  },
  {
    id: '8',
    name: 'Barsha South Branch',
    address: 'My City Center, Barsha South, Next to Carrefour Market, Dubai',
    lat: 25.1100,
    lng: 55.2000,
    phone: '+971 52 456 6100',
    whatsapp: '+971524566100',
    hours: {
      'Monday': '10:00 AM - 10:00 PM',
      'Tuesday': '10:00 AM - 10:00 PM',
      'Wednesday': '10:00 AM - 10:00 PM',
      'Thursday': '10:00 AM - 10:00 PM',
      'Friday': '2:00 PM - 10:00 PM',
      'Saturday': '10:00 AM - 10:00 PM',
      'Sunday': '10:00 AM - 10:00 PM'
    },
    services: ['Custom Tailoring', 'Ready-to-Wear', 'Alterations', 'Fashion Consulting'],
    image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
    isOpen: true
  },
  {
    id: '9',
    name: 'Dubai Festival City Branch',
    address: 'Dubai Festival City Mall, South side, First Floor, Above Lulu Supermarket, Dubai',
    lat: 25.2250,
    lng: 55.3500,
    phone: '+971 55 853 5946',
    whatsapp: '+971558535946',
    hours: {
      'Monday': '10:00 AM - 10:00 PM',
      'Tuesday': '10:00 AM - 10:00 PM',
      'Wednesday': '10:00 AM - 10:00 PM',
      'Thursday': '10:00 AM - 10:00 PM',
      'Friday': '2:00 PM - 10:00 PM',
      'Saturday': '10:00 AM - 10:00 PM',
      'Sunday': '10:00 AM - 10:00 PM'
    },
    services: ['Custom Tailoring', 'Bridal Wear', 'Evening Wear', 'Alterations'],
    image: 'https://images.pexels.com/photos/1884584/pexels-photo-1884584.jpeg?auto=compress&cs=tinysrgb&w=800',
    isOpen: true
  }
];

const BranchMap: React.FC = () => {
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);

  const handleGetDirections = (branch: Branch) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${branch.lat},${branch.lng}`;
    window.open(url, '_blank');
  };

  const handleWhatsApp = (branch: Branch) => {
    const message = encodeURIComponent(`Hi! I'd like to know more about your services at ${branch.name}.`);
    const url = `https://wa.me/${branch.whatsapp.replace('+', '')}?text=${message}`;
    window.open(url, '_blank');
  };

  const getCurrentDayHours = (branch: Branch) => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    return branch.hours[today] || 'Closed';
  };

  return (
    <div className="py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-slate-800 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
          Our Locations
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Visit our 9 conveniently located branches across Dubai and Abu Dhabi for personalized consultations 
          and expert tailoring services. From Business Bay to Palm Jumeirah, we serve you wherever you are.
        </p>
      </div>

      {/* Map Placeholder */}
      <div className="bg-gray-200 rounded-2xl h-96 mb-8 relative overflow-hidden">
        <div 
          className="w-full h-full bg-cover bg-center"
          style={{ 
            backgroundImage: 'url("https://images.pexels.com/photos/1884584/pexels-photo-1884584.jpeg?auto=compress&cs=tinysrgb&w=1200")',
            filter: 'sepia(20%) saturate(120%)'
          }}
        />
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
          <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 text-center">
            <MapPin className="text-teal-600 mx-auto mb-3" size={48} />
            <h3 className="text-xl font-bold text-slate-800 mb-2">Interactive Map</h3>
            <p className="text-gray-600">Find our locations and get directions</p>
          </div>
        </div>
        
        {/* Map Markers */}
        {branches.map((branch, index) => {
          // Distribute markers across the map area
          const positions = [
            { left: '25%', top: '35%' }, // Bay Avenue
            { left: '20%', top: '60%' }, // Palm Jumeirah
            { left: '35%', top: '45%' }, // Greens
            { left: '45%', top: '30%' }, // DIFC
            { left: '30%', top: '70%' }, // Dubai Marina
            { left: '70%', top: '25%' }, // Khalifa City (Abu Dhabi)
            { left: '40%', top: '50%' }, // Layan
            { left: '50%', top: '55%' }, // Barsha South
            { left: '55%', top: '40%' }  // Dubai Festival City
          ];
          
          return (
            <div
              key={branch.id}
              className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
              style={{
                left: positions[index]?.left || '50%',
                top: positions[index]?.top || '50%'
              }}
              onClick={() => setSelectedBranch(branch)}
            >
              <div className="bg-teal-600 text-white p-2 rounded-full shadow-lg hover:bg-teal-700 transition-colors">
                <MapPin size={24} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Branch Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {branches.map((branch) => (
          <div key={branch.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="h-48 relative">
              <img 
                src={branch.image} 
                alt={branch.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  branch.isOpen 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {branch.isOpen ? 'Open Now' : 'Closed'}
                </span>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-slate-800 mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                {branch.name}
              </h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-start space-x-3">
                  <MapPin className="text-gray-400 mt-1 flex-shrink-0" size={18} />
                  <p className="text-gray-600">{branch.address}</p>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Phone className="text-gray-400 flex-shrink-0" size={18} />
                  <a href={`tel:${branch.phone}`} className="text-gray-600 hover:text-teal-600 transition-colors">
                    {branch.phone}
                  </a>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Clock className="text-gray-400 flex-shrink-0" size={18} />
                  <p className="text-gray-600">{getCurrentDayHours(branch)}</p>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-slate-800 mb-2">Services Available:</h4>
                <div className="flex flex-wrap gap-2">
                  {branch.services.map((service) => (
                    <span key={service} className="bg-teal-100 text-teal-800 text-sm px-3 py-1 rounded-full">
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => handleGetDirections(branch)}
                  className="flex-1 bg-teal-600 text-white py-3 px-4 rounded-lg hover:bg-teal-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <Navigation size={18} />
                  <span>Get Directions</span>
                </button>
                
                <button
                  onClick={() => handleWhatsApp(branch)}
                  className="flex-1 bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <MessageCircle size={18} />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Branch Details Modal */}
      {selectedBranch && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                {selectedBranch.name}
              </h3>
              <button
                onClick={() => setSelectedBranch(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-slate-800 mb-2">Opening Hours:</h4>
                <div className="space-y-1">
                  {Object.entries(selectedBranch.hours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between text-sm">
                      <span className="text-gray-600">{day}:</span>
                      <span className="font-medium">{hours}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => handleGetDirections(selectedBranch)}
                  className="flex-1 bg-teal-600 text-white py-2 px-4 rounded-lg hover:bg-teal-700 transition-colors"
                >
                  Directions
                </button>
                <button
                  onClick={() => handleWhatsApp(selectedBranch)}
                  className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                >
                  WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BranchMap;