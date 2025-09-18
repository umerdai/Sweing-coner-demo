import React from 'react';
import Seo from '../components/Seo';

const Origin: React.FC = () => {
  return (
    <div className="pt-20">
      <Seo
        title="Origin - The Sewing Corner | Heritage Tailoring in UAE"
        description="Discover the origins of The Sewing Corner — a family-run tailoring atelier delivering bespoke fits and traditional craftsmanship across UAE."
        image="/images/seo/origin.jpg"
      />
      <section className="py-20 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-6">Our Origin</h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Founded by master tailors with roots in classical European and Middle Eastern tailoring, our atelier blends time-honoured techniques with modern precision.
          </p>
          <p className="text-gray-700">We began as a small workshop and built a reputation on fit, fabric, and attention to detail.</p>
        </div>
      </section>
    </div>
  );
};

export default Origin;
