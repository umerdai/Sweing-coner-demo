import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, DollarSign } from 'lucide-react';

interface ServiceCardProps {
  service: {
    key: string;
    title: string;
    category: string;
    description: string;
    price_from: number;
    duration_range: string;
    gallery: string[];
  };
  featured?: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, featured = false }) => {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 220, damping: 18 }}
      className={`group relative overflow-hidden rounded-2xl shadow-lg transition-all duration-300 ${
        featured ? 'lg:col-span-2 lg:row-span-2' : ''
      }`}
    >
      <div
        className="h-64 bg-cover bg-center relative"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.28), rgba(0,0,0,0.5)), url('${service.gallery[0] || 'https://images.pexels.com/photos/7262775/pexels-photo-7262775.jpeg?auto=compress&cs=tinysrgb&w=800'}')`,
        }}
        role="img"
        aria-label={service.title}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

        <div className="absolute top-4 left-4">
          <span className="bg-teal-600 text-white px-3 py-1 rounded-full text-sm font-medium">
            {service.category}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <h3 className={`font-bold text-white mb-2 ${featured ? 'text-2xl' : 'text-xl'}`} style={{ fontFamily: 'Playfair Display, serif' }}>
            {service.title}
          </h3>
          <p className="text-gray-200 text-sm mb-3 line-clamp-2">{service.description}</p>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1 text-teal-400">
                <DollarSign size={16} />
                <span className="text-sm">From AED {service.price_from}</span>
              </div>
              <div className="flex items-center space-x-1 text-gray-300">
                <Clock size={16} />
                <span className="text-sm">{service.duration_range}</span>
              </div>
            </div>

            <Link
              to={`/services/${service.key}`}
              className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-teal-600 transition-all duration-300 group-hover:scale-110"
              aria-label={`View ${service.title}`}
            >
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 bg-teal-600/0 group-hover:bg-teal-600/10 transition-all duration-300" />
    </motion.article>
  );
};

export default ServiceCard;