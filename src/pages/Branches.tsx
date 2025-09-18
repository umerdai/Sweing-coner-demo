import React from 'react';
import BranchMap from '../components/Branches/BranchMap';

const Branches: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-slate-800 mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Visit Our Branches
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Experience our exceptional tailoring services at our 9 conveniently located branches 
            across Dubai and Abu Dhabi. Each location offers the full range of our premium services 
            with expert craftsmanship and personalized attention.
          </p>
        </div>
      </section>

      {/* Branch Map and Details */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BranchMap />
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🚗</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Free Parking</h3>
              <p className="text-gray-600">
                Complimentary parking available at both locations for your convenience.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">📞</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Book by Phone</h3>
              <p className="text-gray-600">
                Call ahead to schedule your appointment and avoid waiting times.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🚚</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Pickup & Delivery</h3>
              <p className="text-gray-600">
                Convenient pickup and delivery service available for your finished garments.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Branches;