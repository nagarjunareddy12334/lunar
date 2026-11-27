import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { CustomerAuthProvider } from './context/CustomerAuthContext';
import { ProductProvider } from './context/ProductContext';

import AnnouncementBar from './components/layout/AnnouncementBar';
import Navbar from './components/layout/Navbar';
import HeroSection from './components/hero/HeroSection';
import MarqueeTicker from './components/ui/MarqueeTicker';
import DropCountdown from './components/hero/DropCountdown';
import GarmentRack3D from './components/hero/GarmentRack3D';
import ProductCatalog from './components/products/ProductCatalog';

import BrandStory from './components/brand/BrandStory';
import CommunityOrbit from './components/brand/CommunityOrbit';
import Footer from './components/layout/Footer';

import CustomCursor from './components/ui/CustomCursor';
import CelestialCanvas from './components/ui/CelestialCanvas';
import ProductQuickView from './components/products/ProductQuickView';
import SizeGuideModal from './components/products/SizeGuideModal';
import CartDrawer from './components/cart/CartDrawer';
import CheckoutModal from './components/cart/CheckoutModal';
import WishlistDrawer from './components/wishlist/WishlistDrawer';
import SearchModal from './components/ui/SearchModal';
import CustomerModal from './components/customer/CustomerModal';

import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';

function Storefront() {
  // Modal & Drawer State
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const handleNavigate = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenQuickView = (product) => {
    setQuickViewProduct(product);
  };

  const handleCloseQuickView = () => {
    setQuickViewProduct(null);
  };

  return (
    <div className="min-h-screen bg-[#070a14] text-slate-100 flex flex-col font-sans selection:bg-[#f5b700]/35 selection:text-white relative overflow-x-hidden">
      {/* Grand Line Log Pose Interactive Cursor */}
      <CustomCursor />

      {/* Dynamic Grand Line Haki Sparks & Ocean Starlight Canvas */}
      <CelestialCanvas />

      {/* Top Rotating Anime Drop Ticker */}
      <AnnouncementBar />

      {/* Navigation */}
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onNavigate={handleNavigate}
        onSelectCategory={setActiveCategory}
      />

      {/* Main Content Sections */}
      <main className="flex-1 relative z-10">
        {/* 1. Hero with Interactive 3D Anime Streetwear Stage */}
        <HeroSection
          onExplore={() => handleNavigate('catalog')}
          onSelectCategory={setActiveCategory}
          onOpenLookbook={() => handleNavigate('community')}
        />

        {/* Infinite Anime Runway Typography Ticker */}
        <MarqueeTicker speed={35} />

        {/* 2. Next Anime Drop Countdown */}
        <DropCountdown />

        {/* 2.5. 3D Boutique Anime Garment Rack Showcase */}
        <GarmentRack3D
          onExplore={() => handleNavigate('catalog')}
          onQuickView={handleOpenQuickView}
        />

        {/* 3. Product Catalog with Anime Cel-Shaded Cards */}
        <ProductCatalog
          searchQuery={searchQuery}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onQuickView={handleOpenQuickView}
        />

        {/* Infinite Anime Runway Typography Ticker (Reverse Flow) */}
        <MarqueeTicker reverse speed={40} />

        {/* 5. Anime Craftsmanship & Lore */}
        <BrandStory />

        {/* 6. Community Cosplay & Streetwear Lookbook */}
        <CommunityOrbit />
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onSelectCategory={setActiveCategory}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      {/* Modals and Drawers */}
      <ProductQuickView
        product={quickViewProduct}
        isOpen={Boolean(quickViewProduct)}
        onClose={handleCloseQuickView}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

      <CartDrawer
        onOpenCheckout={() => setIsCheckoutOpen(true)}
      />

      <WishlistDrawer
        onQuickView={handleOpenQuickView}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

      <CustomerModal />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(product) => {
          handleOpenQuickView(product);
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <ProductProvider>
          <CartProvider>
            <WishlistProvider>
              <CustomerAuthProvider>
                <AdminAuthProvider>
                  <Routes>
                    {/* Public Storefront */}
                    <Route path="/" element={<Storefront />} />

                    {/* Admin Portal */}
                    <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
                    <Route path="/admin/login" element={<AdminLogin />} />
                    <Route path="/admin/dashboard" element={<AdminDashboard />} />

                    {/* Catch-all redirect to Home */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </AdminAuthProvider>
              </CustomerAuthProvider>
            </WishlistProvider>
          </CartProvider>
        </ProductProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
