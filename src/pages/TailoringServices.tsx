import React from 'react';
import Seo from '../components/Seo';

const TailoringServices: React.FC = () => {
  return (
    <div className="pt-20">
      <Seo
        title="Tailoring Services - The Sewing Corner | Bespoke & Custom Tailoring"
        description="Explore our tailoring services: bespoke suits, bridal wear, alterations and soft furnishings. Crafted by experienced tailors in the UAE."
        image="/images/seo/tailoring-services.jpg"
      />
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-6">Tailoring Services</h1>
          <p className="text-gray-700 mb-4">We offer full tailoring services from bespoke garments to home textiles. Learn about our process and book a consultation.</p>
        </div>
      </section>
    </div>
  );
};

export default TailoringServices;
