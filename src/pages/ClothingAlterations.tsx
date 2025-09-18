import React from 'react';
import Seo from '../components/Seo';

const ClothingAlterations: React.FC = () => {
  return (
    <div className="pt-20">
      <Seo
        title="Clothing Alterations - The Sewing Corner | Expert Alteration Services"
        description="Professional clothing alterations including hemming, resizing, restyling and repairs. Fast, precise and tailored to your needs."
        image="/images/seo/alterations.jpg"
      />
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-6">Clothing Alterations</h1>
          <p className="text-gray-700 mb-4">From simple hems to complex restyles, our team provides accurate alterations with quick turnaround.</p>
        </div>
      </section>
    </div>
  );
};

export default ClothingAlterations;
