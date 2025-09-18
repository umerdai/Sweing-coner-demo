import React from 'react';
import Seo from '../components/Seo';

const BranchContacts: React.FC = () => {
  return (
    <div className="pt-20">
      <Seo
        title="Branch Contacts - The Sewing Corner | Contact Our Branches"
        description="Contact numbers, addresses and opening hours for all The Sewing Corner branches in the UAE. Call to book an appointment today."
        image="/images/seo/contacts.jpg"
      />
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-6">Branch Contacts</h1>
          <p className="text-gray-700 mb-4">Find phone numbers, addresses and opening hours for each of our branches.</p>
        </div>
      </section>
    </div>
  );
};

export default BranchContacts;
