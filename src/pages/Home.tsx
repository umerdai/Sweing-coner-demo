import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Scissors, Crown, Shirt, Home as HomeIcon, Award, Clock, Users } from 'lucide-react';
import Hero from '../components/Common/Hero';
import ServiceCard from '../components/Services/ServiceCard';
import TestimonialCarousel from '../components/Common/TestimonialCarousel';

const services = [
  {
    key: 'custom-tailoring',
    title: 'Custom Tailoring',
    category: 'Bespoke',
    description: 'Handcrafted suits, dresses, and formal wear tailored to your exact measurements and style preferences.',
    price_from: 500,
    duration_range: '2-3 weeks',
    gallery: ['https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=800']
  },
  {
    key: 'alterations',
    title: 'Clothing Alterations',
    category: 'Alterations',
    description: 'Expert alterations for the perfect fit - hemming, taking in, letting out, and restyling.',
    price_from: 100,
    duration_range: '3-5 days',
    gallery: ['https://images.pexels.com/photos/7262775/pexels-photo-7262775.jpeg?auto=compress&cs=tinysrgb&w=800']
  },
  {
    key: 'bridal',
    title: 'Bridal & Formalwear',
    category: 'Special Occasion',
    description: 'Exquisite bridal gowns and formal wear for your most important occasions.',
    price_from: 800,
    duration_range: '4-6 weeks',
    gallery: ['https://images.pexels.com/photos/1415558/pexels-photo-1415558.jpeg?auto=compress&cs=tinysrgb&w=800']
  },
  {
    key: 'soft-furnishings',
    title: 'Soft Furnishings',
    category: 'Home Decor',
    description: 'Custom curtains, cushions, and home décor items to transform your living space.',
    price_from: 300,
    duration_range: '1-2 weeks',
    gallery: ['https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=800']
  }
];

const stats = [
  { icon: Award, number: '15+', label: 'Years Experience' },
  { icon: Users, number: '1000+', label: 'Happy Customers' },
  { icon: Scissors, number: '5000+', label: 'Garments Tailored' },
  { icon: Clock, number: '48hr', label: 'Quick Alterations' }
];

const Home: React.FC = () => {
  return (
    <div>
      <Hero />

      {/* How It Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple steps to get your perfect fit
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Scissors className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">1. Consultation</h3>
              <p className="text-gray-600">Book a consultation to discuss your requirements and style preferences.</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">2. Measurements</h3>
              <p className="text-gray-600">Our expert tailors take precise measurements for the perfect fit.</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Crown className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">3. Crafting</h3>
              <p className="text-gray-600">Master tailors handcraft your garment with meticulous attention to detail.</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Shirt className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">4. Delivery</h3>
              <p className="text-gray-600">Collect your perfectly tailored garment or enjoy our delivery service.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From bespoke tailoring to expert alterations, we offer a complete range of services
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.key} service={service} featured={index === 0} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="bg-teal-600 text-white px-8 py-4 rounded-full hover:bg-teal-700 transition-colors inline-flex items-center space-x-2 font-semibold"
            >
              <span>View All Services</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Portfolio Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Our Work
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See the transformation we create for our customers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Elegant Bridal Gown',
                before: 'https://bridalcollection.pk/wp-content/uploads/2022/04/a-8.jpg',
                after: 'https://bridalcollection.pk/wp-content/uploads/2022/04/a-8.jpg',
                category: 'Bridal'
              },
              {
                title: 'Custom Business Suit',
                before: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=400',
                after: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
                category: 'Formal'
              },
              {
                title: 'Evening Dress Alteration',
                before: 'https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=400',
                after: 'https://images.pexels.com/photos/1385472/pexels-photo-1385472.jpeg?auto=compress&cs=tinysrgb&w=400',
                category: 'Evening'
              }
            ].map((item, index) => (
              <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="aspect-[3/4] relative">
                  <img
                    src={item.after}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="bg-teal-600 text-white px-3 py-1 rounded-full text-sm font-medium mb-3 inline-block">
                      {item.category}
                    </span>
                    <h3 className="text-white font-bold text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/portfolio"
              className="bg-teal-600 text-white px-8 py-4 rounded-full hover:bg-teal-700 transition-colors inline-flex items-center space-x-2 font-semibold"
            >
              <span>View Portfolio</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon size={28} />
                </div>
                <div className="text-3xl font-bold mb-2">{stat.number}</div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialCarousel />

      {/* CTA Section */}
      <section className="py-20 bg-teal-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Ready to Experience Excellence?
          </h2>
          <p className="text-xl mb-8 text-teal-100">
            Book your consultation today and let our master tailors bring your vision to life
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
              Find Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;