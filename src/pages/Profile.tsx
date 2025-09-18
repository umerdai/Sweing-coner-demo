import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Calendar, ShoppingBag, Heart, Settings } from 'lucide-react';

const Profile: React.FC = () => {
  const [activeTab, setActiveTab] = useState('orders');

  const tabs = [
    { id: 'orders', label: 'My Orders', icon: ShoppingBag },
    { id: 'favorites', label: 'Favorites', icon: Heart },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8"
        >
          <div className="bg-gradient-to-r from-teal-600 to-teal-700 h-32"></div>
          <div className="px-8 pb-8">
            <div className="flex items-center -mt-16 mb-6">
              <img
                src="/images/testimonials/customer-1.jpg"
                alt="Profile"
                className="w-32 h-32 rounded-full border-4 border-white shadow-lg"
              />
              <div className="ml-6">
                <h1 className="text-3xl font-bold text-slate-800">John Doe</h1>
                <p className="text-gray-600 flex items-center gap-2">
                  <Mail size={16} /> john.doe@example.com
                </p>
                <p className="text-gray-600 flex items-center gap-2">
                  <Phone size={16} /> +971 50 123 4567
                </p>
                <p className="text-gray-600 flex items-center gap-2">
                  <MapPin size={16} /> Dubai, UAE
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-teal-50 p-6 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <ShoppingBag className="text-teal-600" size={24} />
                  <h3 className="text-lg font-semibold text-slate-800">Total Orders</h3>
                </div>
                <p className="text-3xl font-bold text-teal-600">12</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <Heart className="text-blue-600" size={24} />
                  <h3 className="text-lg font-semibold text-slate-800">Favorites</h3>
                </div>
                <p className="text-3xl font-bold text-blue-600">8</p>
              </div>
              <div className="bg-green-50 p-6 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <Calendar className="text-green-600" size={24} />
                  <h3 className="text-lg font-semibold text-slate-800">Member Since</h3>
                </div>
                <p className="text-lg font-bold text-green-600">Jan 2023</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'text-teal-600 border-b-2 border-teal-600'
                      : 'text-gray-600 hover:text-teal-600'
                  }`}
                >
                  <tab.icon size={20} />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-8">
            {activeTab === 'orders' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Recent Orders</h2>
                <div className="space-y-4">
                  {[1, 2, 3].map((order) => (
                    <div key={order} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-slate-800">Order #00{order}</h3>
                          <p className="text-gray-600">Custom Suit Alteration</p>
                        </div>
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                          Completed
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Dec 15, 2024</span>
                        <span className="text-lg font-bold text-teal-600">AED 250</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'favorites' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Favorite Services</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                      <img
                        src={`/images/services/custom-tailoring.jpg`}
                        alt="Service"
                        className="w-full h-32 object-cover rounded-lg mb-4"
                      />
                      <h3 className="text-lg font-semibold text-slate-800 mb-2">Custom Tailoring</h3>
                      <p className="text-gray-600 mb-4">Professional bespoke tailoring services</p>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-teal-600">AED 500</span>
                        <button className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors">
                          Book Again
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Account Settings</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      defaultValue="John Doe"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      defaultValue="john.doe@example.com"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <input
                      type="tel"
                      defaultValue="+971 50 123 4567"
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>
                  <button className="bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors font-semibold">
                    Save Changes
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
