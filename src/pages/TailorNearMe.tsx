import React from 'react';
import Seo from '../components/Seo';

const TailorNearMe: React.FC = () => {
  return (
    <div className="pt-20">
      <Seo
        title="Tailor Near Me - The Sewing Corner | Find Your Local Tailor"
        description="Locate The Sewing Corner branches near you in Dubai, Abu Dhabi and the UAE. Professional alterations, custom tailoring and consultations by experienced tailors."
        image="/images/seo/near-me.jpg"
      />
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-6">Find a Tailor Near You</h1>
          <p className="text-gray-700 mb-4">We serve multiple locations across the UAE. Use our branch finder or contact us to schedule an appointment.</p>
        </div>
      </section>
    </div>
  );
};

export default TailorNearMe;
