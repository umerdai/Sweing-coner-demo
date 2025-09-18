import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Award, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="relative min-h-[90vh] flex items-center"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url("https://images.pexels.com/photos/7262775/pexels-photo-7262775.jpeg?auto=compress&cs=tinysrgb&w=1920")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          <motion.div className="flex items-center space-x-2 mb-6" initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 }}>
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="text-yellow-400 fill-current" />
              ))}
            </div>
            <span className="text-white font-medium">Trusted by 1,000+ customers</span>
          </motion.div>
          
          <motion.h1 className="text-5xl md:text-7xl font-bold text-white mb-6" style={{ fontFamily: 'Playfair Display, serif' }} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
            Crafting <span className="text-teal-400">Excellence</span>
            <br />
            Since 2009
          </motion.h1>
          
          <motion.p className="text-xl text-gray-200 mb-8 leading-relaxed" initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
            Experience the finest in bespoke tailoring and expert alterations. From custom suits to bridal gowns, 
            we bring your vision to life with precision, care, and unmatched craftsmanship.
          </motion.p>
          
          <motion.div className="flex flex-col sm:flex-row gap-4 mb-12" initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
            <Link
              to="/book"
              className="bg-teal-600 text-white px-8 py-4 rounded-full hover:bg-teal-700 transition-all duration-300 flex items-center justify-center space-x-2 font-semibold text-lg group shadow-lg"
              aria-label="Book your consultation"
            >
              <span>Book Your Consultation</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/portfolio"
              className="bg-transparent text-white border-2 border-white px-8 py-4 rounded-full hover:bg-white hover:text-slate-800 transition-all duration-300 font-semibold text-lg"
              aria-label="View our portfolio"
            >
              View Our Work
            </Link>
          </motion.div>
          
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center">
                <Award className="text-white" size={24} />
              </div>
              <div>
                <p className="text-white font-semibold">15+ Years</p>
                <p className="text-gray-300 text-sm">Experience</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center">
                <Users className="text-white" size={24} />
              </div>
              <div>
                <p className="text-white font-semibold">Expert Team</p>
                <p className="text-gray-300 text-sm">Master Tailors</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;