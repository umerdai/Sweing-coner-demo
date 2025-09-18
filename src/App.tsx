// React import not needed with new JSX transform
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Origin from './pages/Origin';
import TailorNearMe from './pages/TailorNearMe';
import TailorShopNearMe from './pages/TailorShopNearMe';
import BranchContacts from './pages/BranchContacts';
import ClothingAlterations from './pages/ClothingAlterations';
import TailoringServicesPage from './pages/TailoringServices';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import GalleryDetail from './pages/GalleryDetail';
import Book from './pages/Book';
import Branches from './pages/Branches';
import Auth from './pages/Auth';
import CartPage from './pages/Cart';
import Profile from './pages/Profile';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import ChatWidget from './components/ChatWidget';
import { CartProvider } from './lib/cart';
// Navigate removed (unused)

function App() {
  return (
    <Router>
  <CartProvider>
  <div className="min-h-screen bg-white">
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              borderRadius: '10px',
              fontSize: '14px',
              fontWeight: '500',
            },
            success: {
              duration: 4000,
              style: {
                background: '#10B981',
                color: '#fff',
              },
              icon: '✅',
            },
            error: {
              duration: 5000,
              style: {
                background: '#EF4444',
                color: '#fff',
              },
              icon: '❌',
            },
            loading: {
              style: {
                background: '#6B7280',
                color: '#fff',
              },
            },
          }}
        />
        
        <Header />
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            {/* SEO friendly / legacy aliases - dedicated pages for better SEO */}
            <Route path="/origin" element={<Origin />} />
            <Route path="/tailornearme" element={<TailorNearMe />} />
            <Route path="/tailorshopnearme" element={<TailorShopNearMe />} />
            <Route path="/branchcontacts" element={<BranchContacts />} />
            <Route path="/clothingalterations" element={<ClothingAlterations />} />
            <Route path="/tailoringservices" element={<TailoringServicesPage />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/gallery/:id" element={<GalleryDetail />} />
            <Route path="/book" element={<Book />} />
            <Route path="/branches" element={<Branches />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
          </Routes>
        </main>
        
        <Footer />
        <ChatWidget />
  </div>
  </CartProvider>
    </Router>
  );
}

export default App;