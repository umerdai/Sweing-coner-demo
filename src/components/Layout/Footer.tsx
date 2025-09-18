import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">SC</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                  The Sewing Corner
                </h3>
                <p className="text-slate-400">Premium Tailoring & Alterations</p>
              </div>
            </div>
            <p className="text-slate-400 mb-6 max-w-md">
              Experience the finest in bespoke tailoring and alterations. With over 15 years of expertise, 
              we bring your vision to life with precision, care, and unmatched craftsmanship.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors">
                <Twitter size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-slate-400 hover:text-teal-400 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-slate-400 hover:text-teal-400 transition-colors">Our Services</Link></li>
              <li><Link to="/portfolio" className="text-slate-400 hover:text-teal-400 transition-colors">Portfolio</Link></li>
              <li><Link to="/branches" className="text-slate-400 hover:text-teal-400 transition-colors">Locations</Link></li>
              <li><Link to="/blog" className="text-slate-400 hover:text-teal-400 transition-colors">Style Blog</Link></li>
              <li><Link to="/careers" className="text-slate-400 hover:text-teal-400 transition-colors">Careers</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <Phone size={18} className="text-teal-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-slate-400">+971 4 123 4567</p>
                  <p className="text-slate-400">+971 2 987 6543</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail size={18} className="text-teal-400 mt-1 flex-shrink-0" />
                <p className="text-slate-400">info@thesewingcorner.ae</p>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-teal-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-slate-400">Dubai Mall, Level 2</p>
                  <p className="text-slate-400">Abu Dhabi Marina</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Clock size={18} className="text-teal-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-slate-400">Daily: 9:00 AM - 9:00 PM</p>
                  <p className="text-slate-400">Friday: 2:00 PM - 10:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm">
            © 2024 The Sewing Corner. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-slate-400 hover:text-teal-400 transition-colors text-sm">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-slate-400 hover:text-teal-400 transition-colors text-sm">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;