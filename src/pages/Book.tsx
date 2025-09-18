import React from 'react';
import BookingStepper from '../components/Booking/BookingStepper';

const Book: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-slate-50">
      <div className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Book Your Service
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Follow these simple steps to schedule your consultation and begin your tailoring journey with us
          </p>
        </div>
        
        <BookingStepper />
      </div>
    </div>
  );
};

export default Book;