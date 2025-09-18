import React, { useMemo, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, DollarSign, CheckCircle } from 'lucide-react';
// ...existing code...
import ServiceFilters from '../components/Services/ServiceFilters';
import { motion } from 'framer-motion';

const services = [
  {
    key: 'custom-tailoring',
    title: 'Custom Tailoring',
    category: 'Bespoke',
    description: 'Handcrafted suits, dresses, and formal wear tailored to your exact measurements and style preferences. Our master tailors use traditional techniques combined with modern styling to create garments that are uniquely yours.',
    price_from: 500,
    duration_range: '2-3 weeks',
    gallery: ['https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=800'],
    features: ['Personal consultation', 'Precise measurements', 'Premium fabrics', 'Multiple fittings', 'Lifetime alterations'],
    priceTiers: [
      { name: 'Business Suit', price: 500, description: 'Professional everyday wear' },
      { name: 'Formal Suit', price: 800, description: 'Special occasions and events' },
      { name: 'Premium Suit', price: 1200, description: 'Luxury fabrics and detailing' }
    ]
  },
  {
    key: 'alterations',
    title: 'Clothing Alterations',
    category: 'Alterations',
    description: 'Expert alterations for the perfect fit - hemming, taking in, letting out, and restyling. Whether it\'s a favorite dress that needs updating or a suit that requires adjustments, our skilled tailors ensure every garment fits you perfectly.',
    price_from: 100,
    duration_range: '3-5 days',
    gallery: ['https://images.pexels.com/photos/7262775/pexels-photo-7262775.jpeg?auto=compress&cs=tinysrgb&w=800'],
    features: ['Quick turnaround', 'Precision fitting', 'Style updates', 'Damage repairs', 'Size adjustments'],
    priceTiers: [
      { name: 'Basic Alterations', price: 100, description: 'Hemming and basic adjustments' },
      { name: 'Complex Alterations', price: 200, description: 'Significant size changes' },
      { name: 'Restyling', price: 300, description: 'Complete garment transformation' }
    ]
  },
  {
    key: 'bridal',
    title: 'Bridal & Formalwear',
    category: 'Special Occasion',
    description: 'Exquisite bridal gowns and formal wear for your most important occasions. From dream wedding dresses to elegant evening gowns, we create stunning pieces that make you feel absolutely beautiful on your special day.',
    price_from: 800,
    duration_range: '4-6 weeks',
    gallery: ['https://images.pexels.com/photos/1385472/pexels-photo-1385472.jpeg?auto=compress&cs=tinysrgb&w=800'],
    features: ['Bridal consultation', 'Custom design', 'Premium materials', 'Beadwork & embellishments', 'Perfect fit guarantee'],
    priceTiers: [
      { name: 'Simple Elegance', price: 800, description: 'Classic bridal gown' },
      { name: 'Detailed Design', price: 1500, description: 'Intricate beadwork and lace' },
      { name: 'Luxury Couture', price: 2500, description: 'Premium fabrics and hand embellishments' }
    ]
  },
  {
    key: 'soft-furnishings',
    title: 'Soft Furnishings',
    category: 'Home Decor',
    description: 'Custom curtains, cushions, and home décor items to transform your living space. Our interior tailoring service extends our expertise beyond clothing to help you create beautiful, coordinated home environments.',
    price_from: 300,
    duration_range: '1-2 weeks',
    gallery: ['https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=800'],
    features: ['Home consultation', 'Fabric selection', 'Custom measurements', 'Professional installation', 'Design coordination'],
    priceTiers: [
      { name: 'Basic Curtains', price: 300, description: 'Simple window treatments' },
      { name: 'Designer Curtains', price: 600, description: 'Premium fabrics and styling' },
      { name: 'Complete Room', price: 1200, description: 'Full soft furnishing package' }
    ]
  }
];

const Services: React.FC = () => {
  const [filters, setFilters] = useState({
    query: '',
    category: null as string | null,
    minPrice: null as number | null,
    maxPrice: null as number | null,
    location: null as string | null,
    rating: null as number | null,
    duration: null as string | null
  });
  const [limit, setLimit] = useState(8);

  const categories = useMemo(() => Array.from(new Set(services.map((s) => s.category))), []);

  const handleFilterChange = useCallback((f: {
    query: string;
    category: string | null;
    minPrice: number | null;
    maxPrice: number | null;
    location: string | null;
    rating: number | null;
    duration: string | null;
  }) => {
    setFilters(f);
    setLimit(8);
  }, []);

  const filtered = useMemo(() => {
    return services.filter((s) => {
      if (filters.query) {
        const q = filters.query.toLowerCase();
        if (!(s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q) || s.category.toLowerCase().includes(q))) return false;
      }
      if (filters.category && s.category !== filters.category) return false;
      if (filters.minPrice != null && s.price_from < filters.minPrice) return false;
      if (filters.maxPrice != null && s.price_from > filters.maxPrice) return false;
      // Note: location, rating, and duration filters would need additional service data to work properly
      return true;
    });
  }, [filters]);

  const visible = filtered.slice(0, limit);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-slate-800 mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Our Services
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            From bespoke tailoring to expert alterations, discover our comprehensive range of 
            services designed to bring out the best in every garment and every client.
          </p>
          <Link
            to="/book"
            className="bg-teal-600 text-white px-8 py-4 rounded-full hover:bg-teal-700 transition-colors inline-flex items-center space-x-2 font-semibold"
          >
            <span>Book Consultation</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceFilters categories={categories} onChange={handleFilterChange} />

          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Showing <span className="font-semibold text-slate-800">{visible.length}</span> of <span className="font-semibold">{filtered.length}</span> services</p>
            </div>
          </div>

          <motion.div layout className="grid md:grid-cols-2 gap-8">
            {visible.map((service) => (
              <motion.div key={service.key} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }}>
                <div className="bg-slate-50 rounded-2xl p-6">
                  <div className="mb-6">
                    <img loading="lazy" src={service.gallery[0]} alt={service.title} className="w-full h-48 object-cover rounded-xl mb-4" />
                    <span className="bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm font-medium">{service.category}</span>
                  </div>

                  <h2 className="text-2xl font-bold text-slate-800 mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>{service.title}</h2>
                  <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>

                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1 text-teal-600"><DollarSign size={18} /><span className="font-semibold">From AED {service.price_from}</span></div>
                      <div className="flex items-center space-x-1 text-gray-500"><Clock size={18} /><span>{service.duration_range}</span></div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-slate-800 mb-3">What's Included:</h4>
                    <div className="grid md:grid-cols-2 gap-2">
                      {service.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className="text-teal-600 flex-shrink-0" size={16} />
                          <span className="text-gray-600 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-slate-800 mb-3">Pricing Options:</h4>
                    <div className="space-y-3">
                      {service.priceTiers.map((tier, index) => (
                        <div key={index} className="bg-white p-3 rounded-lg">
                          <div className="flex justify-between items-start">
                            <div>
                              <h5 className="font-semibold text-slate-800">{tier.name}</h5>
                              <p className="text-gray-600 text-sm">{tier.description}</p>
                            </div>
                            <span className="font-bold text-teal-600">AED {tier.price}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link to={`/services/${service.key}`} className="w-full bg-teal-600 text-white py-3 px-6 rounded-lg hover:bg-teal-700 transition-colors inline-flex items-center justify-center space-x-2 font-semibold">
                    <span>Learn More</span>
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filtered.length > visible.length && (
            <div className="mt-8 text-center">
              <button onClick={() => setLimit((l) => l + 8)} className="bg-teal-600 text-white px-6 py-3 rounded-full hover:bg-teal-700 transition-colors">Load more</button>
            </div>
          )}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Our Process
            </h2>
            <p className="text-xl text-gray-600">
              Every project follows our time-tested approach for exceptional results
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Consultation',
                description: 'Discuss your vision, style preferences, and requirements'
              },
              {
                step: '02',
                title: 'Design & Planning',
                description: 'Create detailed plans and select materials'
              },
              {
                step: '03',
                title: 'Crafting',
                description: 'Expert tailoring with multiple quality checkpoints'
              },
              {
                step: '04',
                title: 'Final Fitting',
                description: 'Perfect the fit and make final adjustments'
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-teal-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-teal-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 text-teal-100">
            Book your consultation today and let us help you create something extraordinary
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/book"
              className="bg-white text-teal-600 px-8 py-4 rounded-full hover:bg-gray-100 transition-colors font-semibold inline-flex items-center justify-center space-x-2"
            >
              <span>Book Now</span>
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/branches"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-teal-600 transition-colors font-semibold"
            >
              Visit Our Stores
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;