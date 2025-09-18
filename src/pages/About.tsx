import React from 'react';
import { Award, Users, Heart, Clock, Scissors, Crown } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-slate-800 mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                Our Story
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                For over 15 years, The Sewing Corner has been synonymous with exceptional tailoring 
                and uncompromising quality in the UAE. What started as a small family business has 
                grown into the region's most trusted name in bespoke tailoring and alterations.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center">
                    <Award className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800">Premium Quality</h3>
                    <p className="text-gray-600 text-sm">Uncompromising standards</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center">
                    <Heart className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800">Personal Touch</h3>
                    <p className="text-gray-600 text-sm">Every piece is unique</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/7262775/pexels-photo-7262775.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Tailoring workspace"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="text-3xl font-bold text-teal-600 mb-1">15+</div>
                <div className="text-gray-700 font-medium">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Our Journey
            </h2>
            <p className="text-xl text-gray-600">
              Milestones that shaped our commitment to excellence
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-teal-600"></div>
            
            <div className="space-y-12">
              {[
                {
                  year: '2009',
                  title: 'The Beginning',
                  description: 'Founded with a vision to bring world-class tailoring to the UAE',
                  icon: Scissors
                },
                {
                  year: '2012',
                  title: 'Dubai Mall Branch',
                  description: 'Opened our flagship store in the heart of Dubai',
                  icon: Crown
                },
                {
                  year: '2016',
                  title: 'Abu Dhabi Expansion',
                  description: 'Extended our services to the capital with Marina branch',
                  icon: Users
                },
                {
                  year: '2020',
                  title: '1000+ Customers',
                  description: 'Celebrated serving over 1000 satisfied customers',
                  icon: Heart
                },
                {
                  year: '2024',
                  title: 'Digital Innovation',
                  description: 'Launched online booking and customer portal',
                  icon: Award
                }
              ].map((milestone, index) => (
                <div key={milestone.year} className={`flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center">
                          <milestone.icon className="text-white" size={20} />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-slate-800">{milestone.title}</h3>
                          <p className="text-teal-600 font-semibold">{milestone.year}</p>
                        </div>
                      </div>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  
                  <div className="w-6 h-6 bg-teal-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Meet Our Master Tailors
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our team of skilled artisans brings decades of combined experience and passion for perfect craftsmanship
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Hassan Al-Rashid',
                role: 'Master Tailor & Founder',
                experience: '25+ years',
                specialty: 'Bespoke Suits & Formalwear',
                image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400'
              },
              {
                name: 'Maria Santos',
                role: 'Bridal Specialist',
                experience: '18+ years',
                specialty: 'Wedding Dresses & Evening Gowns',
                image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400'
              },
              {
                name: 'Ahmed Khalil',
                role: 'Alterations Expert',
                experience: '20+ years',
                specialty: 'Precision Alterations & Repairs',
                image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400'
              }
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-800 mb-1">{member.name}</h3>
                  <p className="text-teal-600 font-semibold mb-2">{member.role}</p>
                  <p className="text-gray-600 mb-4">{member.specialty}</p>
                  <div className="flex items-center justify-between">
                    <span className="bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm font-medium">
                      {member.experience}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Our Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: 'Excellence',
                description: 'We never compromise on quality and always strive for perfection in every stitch.'
              },
              {
                icon: Heart,
                title: 'Passion',
                description: 'Our love for tailoring shows in every garment we create and every customer we serve.'
              },
              {
                icon: Users,
                title: 'Customer First',
                description: 'Your satisfaction and happiness are at the center of everything we do.'
              },
              {
                icon: Clock,
                title: 'Reliability',
                description: 'We honor our commitments and deliver on time, every time, without exception.'
              }
            ].map((value, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-teal-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Experience the Difference
          </h2>
          <p className="text-xl mb-8 text-teal-100">
            Join our family of satisfied customers and discover what true craftsmanship feels like
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/book"
              className="bg-white text-teal-600 px-8 py-4 rounded-full hover:bg-gray-100 transition-colors font-semibold"
            >
              Schedule Consultation
            </a>
            <a
              href="/portfolio"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-teal-600 transition-colors font-semibold"
            >
              View Our Work
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;