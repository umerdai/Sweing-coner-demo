import React from 'react';
import Seo from '../components/Seo';

const TailorShopNearMe: React.FC = () => {
  return (
    <div className="pt-20">
      <Seo
        title="Tailor Shop Near Me - The Sewing Corner | Convenient Tailor Shops"
        description="Visit our tailor shops across the UAE for quick alterations, fittings and bespoke orders. High-quality work with fast turnaround."
        image="/images/seo/shop-near-me.jpg"
      />
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-6">Tailor Shops Near You</h1>
          <p className="text-gray-700 mb-4">Our shops are staffed by experienced tailors ready to help with fittings and walk-in alterations.</p>
        </div>
      </section>
    </div>
  );
};

export default TailorShopNearMe;
