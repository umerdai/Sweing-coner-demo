import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, Eye } from 'lucide-react';

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  beforeImage: string;
  afterImage: string;
  description: string;
  tags: string[];
}

const portfolioData: PortfolioItem[] = [
  {
    id: '1',
    title: 'Elegant Evening Gown',
    category: 'Evening',
    beforeImage: 'https://images.pexels.com/photos/1385472/pexels-photo-1385472.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/1385472/pexels-photo-1385472.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Complete transformation of a vintage evening gown with modern styling. This elegant piece features intricate beadwork, custom fit adjustments, and contemporary design elements that blend classic elegance with modern fashion trends.',
    tags: ['alteration', 'evening wear', 'vintage', 'beadwork']
  },

  {
    id: '3',
    title: 'Business Suit Tailoring',
    category: 'Formal',
    beforeImage: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Perfect fit business suit with contemporary styling. This executive ensemble features precision tailoring, modern cut adjustments, and premium fabric choices that command respect in any professional setting.',
    tags: ['tailoring', 'business', 'formal', 'executive']
  },
  {
    id: '4',
    title: 'Curtain Design & Alteration',
    category: 'Home',
    beforeImage: 'https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Custom window treatments with luxurious fabric and perfect fit. These bespoke curtains transform any space with elegant drapery, custom measurements, and premium materials that enhance both functionality and aesthetic appeal.',
    tags: ['home decor', 'curtains', 'interior', 'custom']
  },
  {
    id: '5',
    title: 'Designer Wedding Suit',
    category: 'Bridal',
    beforeImage: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Luxurious groom suit with hand-stitched details and premium Italian wool. This sophisticated ensemble combines traditional elegance with modern tailoring techniques for the perfect wedding day appearance.',
    tags: ['wedding', 'groom', 'luxury', 'italian wool']
  },

  {
    id: '7',
    title: 'Corporate Uniform Collection',
    category: 'Formal',
    beforeImage: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Complete corporate uniform design and production for a leading hospitality group. Professional appearance with comfort and durability, featuring custom branding and ergonomic design for optimal performance.',
    tags: ['corporate', 'uniform', 'hospitality', 'branding']
  },
  {
    id: '8',
    title: 'Luxury Home Upholstery',
    category: 'Home',
    beforeImage: 'https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Premium upholstery for luxury villa living room. Custom fabric selection, expert craftsmanship, and perfect fit ensure this furniture piece becomes the centerpiece of sophisticated home decor.',
    tags: ['upholstery', 'luxury', 'furniture', 'villa']
  },

  {
    id: '10',
    title: 'Traditional Emirati Thobe',
    category: 'Formal',
    beforeImage: 'https://images.pexels.com/photos/3985165/pexels-photo-3985165.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/3985165/pexels-photo-3985165.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Authentic Emirati thobe with traditional embroidery and modern tailoring. Hand-stitched gold thread work, premium cotton fabric, and cultural authenticity combined with contemporary comfort and fit.',
    tags: ['traditional', 'emirati', 'embroidery', 'cultural']
  },
  {
    id: '11',
    title: 'Baby Christening Gown',
    category: 'Bridal',
    beforeImage: 'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Delicate christening gown for newborn with heirloom-quality craftsmanship. Softest silk fabric, hand-sewn details, and traditional design create a precious garment for this special family occasion.',
    tags: ['christening', 'baby', 'heirloom', 'delicate']
  },

];

const categories = ['All', 'Bridal', 'Evening', 'Formal', 'Home', 'Accessories'];

const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredItems = selectedCategory === 'All' 
    ? portfolioData 
    : portfolioData.filter(item => item.category === selectedCategory);

  return (
    <div className="py-12">
      {/* Category Filter */}
      <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
        <Filter className="text-gray-500" size={20} />
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
              selectedCategory === category
                ? 'bg-teal-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-teal-50 hover:text-teal-600'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Portfolio Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item) => (
          <Link
            key={item.id}
            to={`/gallery/${item.id}`}
            className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 block"
          >
            <div className="aspect-[4/5] relative">
              <img
                src={item.afterImage}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                  <Eye className="text-white" size={24} />
                </div>
              </div>
              
              <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 className="text-white font-bold text-lg mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {item.title}
                </h3>
                <p className="text-gray-200 text-sm">{item.category}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {item.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="bg-teal-600 text-white text-xs px-2 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Gallery;