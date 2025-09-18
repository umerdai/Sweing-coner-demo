import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Heart, Share2, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  beforeImage: string;
  afterImage: string;
  description: string;
  tags: string[];
  clientName?: string;
  completionDate?: string;
  duration?: string;
  materials?: string[];
  techniques?: string[];
  rating?: number;
  reviews?: number;
  galleryImages?: string[];
}

const portfolioData: PortfolioItem[] = [
  {
    id: '1',
    title: 'Elegant Evening Gown',
    category: 'Evening',
    beforeImage: 'https://images.pexels.com/photos/1385472/pexels-photo-1385472.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/1385472/pexels-photo-1385472.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Complete transformation of a vintage evening gown with modern styling. This elegant piece features intricate beadwork, custom fit adjustments, and contemporary design elements that blend classic elegance with modern fashion trends.',
    tags: ['alteration', 'evening wear', 'vintage', 'beadwork'],
    clientName: 'Sarah Johnson',
    completionDate: 'December 2023',
    duration: '3 weeks',
    materials: ['Silk chiffon', 'Crystal beads', 'Satin lining', 'Invisible zipper'],
    techniques: ['Beading', 'Hemming', 'Structural alterations', 'Custom fitting'],
    rating: 5.0,
    reviews: 12,
    galleryImages: [
      'https://images.pexels.com/photos/1385472/pexels-photo-1385472.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1488462/pexels-photo-1488462.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1415558/pexels-photo-1415558.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '2',
    title: 'Custom Bridal Dress',
    category: 'Bridal',
    beforeImage: 'https://images.pexels.com/photos/1415558/pexels-photo-1415558.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/1415558/pexels-photo-1415558.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Bespoke bridal gown with intricate beadwork and custom fit. This dream wedding dress incorporates the bride\'s vision with meticulous attention to detail, featuring hand-sewn pearls, custom lace overlays, and a perfect silhouette that flatters every body type.',
    tags: ['custom', 'bridal', 'beadwork', 'wedding'],
    clientName: 'Emily Chen',
    completionDate: 'November 2023',
    duration: '6 weeks',
    materials: ['Italian lace', 'French silk', 'Freshwater pearls', 'Crystal beads'],
    techniques: ['Hand beading', 'Corsetry construction', 'Lace application', 'Custom draping'],
    rating: 5.0,
    reviews: 28,
    galleryImages: [
      'https://images.pexels.com/photos/1415558/pexels-photo-1415558.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1488462/pexels-photo-1488462.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '3',
    title: 'Business Suit Tailoring',
    category: 'Formal',
    beforeImage: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Perfect fit business suit with contemporary styling. This executive ensemble features precision tailoring, modern cut adjustments, and premium fabric choices that command respect in any professional setting.',
    tags: ['tailoring', 'business', 'formal', 'executive'],
    clientName: 'Michael Rodriguez',
    completionDate: 'October 2023',
    duration: '2 weeks',
    materials: ['Wool blend', 'Silk lining', 'Horn buttons', 'Polyester thread'],
    techniques: ['Full canvas construction', 'Hand stitching', 'Shoulder padding', 'Vent adjustments'],
    rating: 4.9,
    reviews: 15,
    galleryImages: [
      'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1385472/pexels-photo-1385472.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '4',
    title: 'Curtain Design & Alteration',
    category: 'Home',
    beforeImage: 'https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Custom window treatments with luxurious fabric and perfect fit. These bespoke curtains transform any space with elegant drapery, custom measurements, and premium materials that enhance both functionality and aesthetic appeal.',
    tags: ['home decor', 'curtains', 'interior', 'custom'],
    clientName: 'Jennifer Park',
    completionDate: 'September 2023',
    duration: '1 week',
    materials: ['Velvet fabric', 'Brass hardware', 'Thermal lining', 'Weighted hem'],
    techniques: ['Precision measuring', 'Pleat stitching', 'Hardware installation', 'Thermal treatment'],
    rating: 4.8,
    reviews: 8,
    galleryImages: [
      'https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1488462/pexels-photo-1488462.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '5',
    title: 'Designer Wedding Suit',
    category: 'Bridal',
    beforeImage: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Luxurious groom suit with hand-stitched details and premium Italian wool. This sophisticated ensemble combines traditional elegance with modern tailoring techniques for the perfect wedding day appearance. The suit features custom monogramming and impeccable fit.',
    tags: ['wedding', 'groom', 'luxury', 'italian wool'],
    clientName: 'David Thompson',
    completionDate: 'August 2023',
    duration: '4 weeks',
    materials: ['Italian wool', 'Silk lining', 'Mother-of-pearl buttons', 'Gold thread'],
    techniques: ['Bespoke tailoring', 'Hand stitching', 'Monogramming', 'Canvas construction'],
    rating: 5.0,
    reviews: 22,
    galleryImages: [
      'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '6',
    title: 'Vintage Dress Restoration',
    category: 'Evening',
    beforeImage: 'https://images.pexels.com/photos/1698359/pexels-photo-1698359.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/1698358/pexels-photo-1698358.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Meticulous restoration of a 1950s vintage dress. Expert fabric repair, color restoration, and structural reinforcement bring this timeless piece back to its original glory while maintaining historical authenticity. Every stitch and seam has been carefully preserved.',
    tags: ['restoration', 'vintage', 'repair', 'historical'],
    clientName: 'Margaret Wilson',
    completionDate: 'July 2023',
    duration: '5 weeks',
    materials: ['Original silk fabric', 'Vintage lace', 'Period-appropriate thread', 'Conservation materials'],
    techniques: ['Fabric conservation', 'Color restoration', 'Structural repair', 'Period stitching'],
    rating: 4.9,
    reviews: 18,
    galleryImages: [
      'https://images.pexels.com/photos/1698358/pexels-photo-1698358.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1698359/pexels-photo-1698359.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1385472/pexels-photo-1385472.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '7',
    title: 'Corporate Uniform Collection',
    category: 'Formal',
    beforeImage: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Complete corporate uniform design and production for a leading hospitality group. Professional appearance with comfort and durability, featuring custom branding and ergonomic design for optimal performance. Includes jackets, trousers, and accessories.',
    tags: ['corporate', 'uniform', 'hospitality', 'branding'],
    clientName: 'Arabian Nights Hotel Group',
    completionDate: 'June 2023',
    duration: '8 weeks',
    materials: ['Performance fabric', 'Branded buttons', 'Comfort lining', 'Durable thread'],
    techniques: ['Bulk production', 'Quality control', 'Branding integration', 'Ergonomic design'],
    rating: 4.8,
    reviews: 35,
    galleryImages: [
      'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '8',
    title: 'Luxury Home Upholstery',
    category: 'Home',
    beforeImage: 'https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Premium upholstery for luxury villa living room. Custom fabric selection, expert craftsmanship, and perfect fit ensure this furniture piece becomes the centerpiece of sophisticated home decor. Features include deep button tufting and premium leather accents.',
    tags: ['upholstery', 'luxury', 'furniture', 'villa'],
    clientName: 'Ahmed Al Mansoori',
    completionDate: 'May 2023',
    duration: '3 weeks',
    materials: ['Premium leather', 'High-density foam', 'Brass studs', 'Italian fabric'],
    techniques: ['Deep button tufting', 'Leather craftsmanship', 'Structural reinforcement', 'Custom patterning'],
    rating: 4.9,
    reviews: 14,
    galleryImages: [
      'https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '9',
    title: 'Red Carpet Gown',
    category: 'Evening',
    beforeImage: 'https://images.pexels.com/photos/1381555/pexels-photo-1381555.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/1381555/pexels-photo-1381555.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Stunning red carpet gown for celebrity event. Crystal embellishments, flowing silhouette, and premium fabric create a show-stopping piece that captures attention and reflects star-quality craftsmanship. Features include hand-placed crystals and custom train design.',
    tags: ['red carpet', 'celebrity', 'crystal', 'premium'],
    clientName: 'Layla Al-Zahra',
    completionDate: 'April 2023',
    duration: '7 weeks',
    materials: ['Duchess satin', 'Swarovski crystals', 'Silk organza', 'Invisible zipper'],
    techniques: ['Crystal application', 'Train construction', 'Bias cut draping', 'Structural boning'],
    rating: 5.0,
    reviews: 31,
    galleryImages: [
      'https://images.pexels.com/photos/1381555/pexels-photo-1381555.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1381556/pexels-photo-1381556.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1385472/pexels-photo-1385472.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '10',
    title: 'Traditional Emirati Thobe',
    category: 'Formal',
    beforeImage: 'https://images.pexels.com/photos/3985165/pexels-photo-3985165.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/3985165/pexels-photo-3985165.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Authentic Emirati thobe with traditional embroidery and modern tailoring. Hand-stitched gold thread work, premium cotton fabric, and cultural authenticity combined with contemporary comfort and fit. Features include traditional Bisht collar and prayer crease.',
    tags: ['traditional', 'emirati', 'embroidery', 'cultural'],
    clientName: 'Sultan Al-Maktoum',
    completionDate: 'March 2023',
    duration: '2 weeks',
    materials: ['Premium Egyptian cotton', 'Gold thread', 'Silk lining', 'Traditional buttons'],
    techniques: ['Gold embroidery', 'Traditional stitching', 'Prayer crease', 'Bisht collar construction'],
    rating: 4.9,
    reviews: 26,
    galleryImages: [
      'https://images.pexels.com/photos/3985165/pexels-photo-3985165.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3985166/pexels-photo-3985166.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '11',
    title: 'Baby Christening Gown',
    category: 'Bridal',
    beforeImage: 'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Delicate christening gown for newborn with heirloom-quality craftsmanship. Softest silk fabric, hand-sewn details, and traditional design create a precious garment for this special family occasion. Features include delicate lace overlays and satin ribbon accents.',
    tags: ['christening', 'baby', 'heirloom', 'delicate'],
    clientName: 'Maria Gonzalez',
    completionDate: 'February 2023',
    duration: '4 weeks',
    materials: ['Silk batiste', 'French lace', 'Satin ribbon', 'Pearl buttons'],
    techniques: ['Delicate stitching', 'Lace application', 'Ribbon work', 'Heirloom construction'],
    rating: 5.0,
    reviews: 19,
    galleryImages: [
      'https://images.pexels.com/photos/1697215/pexels-photo-1697215.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1415558/pexels-photo-1415558.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1488462/pexels-photo-1488462.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '12',
    title: 'Designer Handbag Restoration',
    category: 'Accessories',
    beforeImage: 'https://images.pexels.com/photos/1152076/pexels-photo-1152076.jpeg?auto=compress&cs=tinysrgb&w=800',
    afterImage: 'https://images.pexels.com/photos/1152076/pexels-photo-1152076.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Luxury designer handbag restoration and customization. Expert leather repair, hardware replacement, and custom monogramming transform this vintage piece into a modern, functional accessory. Includes leather conditioning and structural reinforcement.',
    tags: ['handbag', 'restoration', 'luxury', 'customization'],
    clientName: 'Isabella Rossi',
    completionDate: 'January 2023',
    duration: '3 weeks',
    materials: ['Vintage leather', 'Gold hardware', 'Custom monogram', 'Conditioning oils'],
    techniques: ['Leather repair', 'Hardware replacement', 'Monogramming', 'Structural reinforcement'],
    rating: 4.8,
    reviews: 16,
    galleryImages: [
      'https://images.pexels.com/photos/1152076/pexels-photo-1152076.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1385472/pexels-photo-1385472.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  }
];

const GalleryDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);

  const item = portfolioData.find(item => item.id === id);

  useEffect(() => {
    if (!item) {
      navigate('/gallery');
    }
  }, [item, navigate]);

  if (!item) {
    return null;
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === (item.galleryImages?.length || 1) - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? (item.galleryImages?.length || 1) - 1 : prev - 1
    );
  };

  const currentImage = item.galleryImages?.[currentImageIndex] || item.afterImage;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gray-50"
    >
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link
              to="/gallery"
              className="flex items-center text-gray-600 hover:text-teal-600 transition-colors"
            >
              <ArrowLeft size={20} className="mr-2" />
              Back to Gallery
            </Link>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsFavorited(!isFavorited)}
                className={`p-2 rounded-full transition-colors ${
                  isFavorited ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:text-red-500'
                }`}
              >
                <Heart size={20} fill={isFavorited ? 'currentColor' : 'none'} />
              </button>
              <button className="p-2 text-gray-400 hover:text-teal-600 transition-colors">
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg bg-white"
            >
              <img
                src={currentImage}
                alt={`${item.title} - Image ${currentImageIndex + 1}`}
                className="w-full h-full object-cover"
              />

              {/* Navigation Arrows */}
              {item.galleryImages && item.galleryImages.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}

              {/* Image Counter */}
              {item.galleryImages && item.galleryImages.length > 1 && (
                <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                  {currentImageIndex + 1} / {item.galleryImages.length}
                </div>
              )}
            </motion.div>

            {/* Thumbnail Gallery */}
            {item.galleryImages && item.galleryImages.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto pb-2">
                {item.galleryImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      index === currentImageIndex ? 'border-teal-500' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Project Details */}
          <div className="space-y-8">
            {/* Title and Rating */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="bg-teal-100 text-teal-800 text-sm font-medium px-3 py-1 rounded-full">
                  {item.category}
                </span>
                {item.rating && (
                  <div className="flex items-center space-x-1">
                    <Star className="text-yellow-400 fill-current" size={16} />
                    <span className="text-sm font-medium">{item.rating}</span>
                    <span className="text-sm text-gray-500">({item.reviews} reviews)</span>
                  </div>
                )}
              </div>

              <h1 className="text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                {item.title}
              </h1>

              <p className="text-lg text-gray-700 leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Project Info */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Project Details</h3>
              <div className="grid grid-cols-2 gap-4">
                {item.clientName && (
                  <div>
                    <p className="text-sm text-gray-500">Client</p>
                    <p className="font-medium">{item.clientName}</p>
                  </div>
                )}
                {item.completionDate && (
                  <div>
                    <p className="text-sm text-gray-500">Completed</p>
                    <p className="font-medium">{item.completionDate}</p>
                  </div>
                )}
                {item.duration && (
                  <div>
                    <p className="text-sm text-gray-500">Duration</p>
                    <p className="font-medium">{item.duration}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-gray-500">Category</p>
                  <p className="font-medium">{item.category}</p>
                </div>
              </div>
            </div>

            {/* Materials & Techniques */}
            {(item.materials || item.techniques) && (
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Materials & Techniques</h3>
                <div className="space-y-4">
                  {item.materials && (
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Materials Used</p>
                      <div className="flex flex-wrap gap-2">
                        {item.materials.map((material) => (
                          <span key={material} className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full">
                            {material}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {item.techniques && (
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Techniques Applied</p>
                      <div className="flex flex-wrap gap-2">
                        {item.techniques.map((technique) => (
                          <span key={technique} className="bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-full">
                            {technique}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Tags */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span key={tag} className="bg-teal-100 text-teal-800 text-sm px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/book"
                className="flex-1 bg-teal-600 text-white text-center py-3 px-6 rounded-xl font-medium hover:bg-teal-700 transition-colors"
              >
                Book Similar Service
              </Link>
              <Link
                to="/contact"
                className="flex-1 bg-gray-100 text-gray-900 text-center py-3 px-6 rounded-xl font-medium hover:bg-gray-200 transition-colors"
              >
                Get Quote
              </Link>
            </div>
          </div>
        </div>

        {/* Related Projects */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>
            Related Projects
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {portfolioData
              .filter(project => project.id !== item.id && project.category === item.category)
              .slice(0, 3)
              .map((project) => (
                <Link
                  key={project.id}
                  to={`/gallery/${project.id}`}
                  className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
                >
                  <div className="aspect-[4/5] relative">
                    <img
                      src={project.afterImage}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 group-hover:text-teal-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-500">{project.category}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default GalleryDetail;
