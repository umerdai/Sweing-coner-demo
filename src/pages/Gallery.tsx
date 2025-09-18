import React from 'react';
import GalleryComponent from '../components/Portfolio/Gallery';

const Gallery: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-slate-800 mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Our Gallery
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Discover the transformations we've created for our clients. Each piece tells a story 
            of craftsmanship, attention to detail, and the pursuit of perfection.
          </p>
          <div className="flex items-center justify-center space-x-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-600">500+</div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-600">15</div>
              <div className="text-gray-600">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-600">98%</div>
              <div className="text-gray-600">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GalleryComponent />
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Our Specialties
            </h2>
            <p className="text-xl text-gray-600">
              From bridal elegance to business sophistication
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Bridal & Wedding',
                count: '150+',
                description: 'Dream wedding dresses and formal bridal wear',
                image: 'https://bridalcollection.pk/wp-content/uploads/2022/04/a-8.jpg',
                color: 'from-pink-500 to-rose-600'
              },
              {
                title: 'Evening & Formal',
                count: '200+',
                description: 'Elegant evening gowns and formal attire',
                image: 'https://images.pexels.com/photos/1385472/pexels-photo-1385472.jpeg?auto=compress&cs=tinysrgb&w=400',
                color: 'from-purple-500 to-indigo-600'
              },
              {
                title: 'Business & Suits',
                count: '250+',
                description: 'Professional tailoring and alterations',
                image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
                color: 'from-gray-600 to-slate-700'
              },
              {
                title: 'Home Decor',
                count: '100+',
                description: 'Custom curtains and soft furnishings',
                image: 'https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=400',
                color: 'from-teal-500 to-cyan-600'
              }
            ].map((category, index) => (
              <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="aspect-[3/4] relative">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-80`} />
                  
                  <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                    <div className="text-2xl font-bold mb-1">{category.count}</div>
                    <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                      {category.title}
                    </h3>
                    <p className="text-sm text-gray-200">{category.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-teal-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Ready to Create Your Story?
          </h2>
          <p className="text-xl mb-8 text-teal-100">
            Let us help you create something beautiful that reflects your unique style and personality
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/book"
              className="bg-white text-teal-600 px-8 py-4 rounded-full hover:bg-gray-100 transition-colors font-semibold"
            >
              Start Your Project
            </a>
            <a
              href="/services"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-teal-600 transition-colors font-semibold"
            >
              View Services
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;