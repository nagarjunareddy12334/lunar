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
import CategoryGrid from './components/products/CategoryGrid';
import GarmentRack3D from './components/hero/GarmentRack3D';
import ProductCatalog from './components/products/ProductCatalog';
import ProductDetailPage from './components/products/ProductDetailPage';
import FabricGuideSection from './components/brand/FabricGuideSection';
import LookbookBuilder from './components/lookbook/LookbookBuilder';
import DropCountdown from './components/hero/DropCountdown';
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
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const handleNavigate = (sectionId) => {
    if (selectedProduct) {
      setSelectedProduct(null);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategoryAndScroll = (categoryId) => {
    setActiveCategory(categoryId);
    handleNavigate('catalog');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-[#f3efe6] flex flex-col font-sans selection:bg-[#c8a97e]/35 selection:text-white relative overflow-x-hidden">
      {/* Precision Atelier Cursor */}
      <CustomCursor />

      {/* Subtle Ambient Atelier Light & Textile Dust Canvas */}
      <CelestialCanvas />

      {/* Top Editorial Announcement Bar */}
      <AnnouncementBar />

      {/* Sticky Atelier Navigation */}
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onNavigate={handleNavigate}
        onSelectCategory={setActiveCategory}
        onGoHome={() => setSelectedProduct(null)}
      />

      {/* Main Storefront or Dedicated Product Detail View */}
      {selectedProduct ? (
        <ProductDetailPage
          product={selectedProduct}
          onBack={() => setSelectedProduct(null)}
          onSelectProduct={(prod) => setSelectedProduct(prod)}
          onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
          onOpenCheckout={() => setIsCheckoutOpen(true)}
          onQuickView={(prod) => setQuickViewProduct(prod)}
        />
      ) : (
        <main className="flex-1 relative z-10">
          {/* 01 // Hero Exhibition with Interactive 3D Garment Stage */}
          <HeroSection
            onExplore={() => handleNavigate('catalog')}
            onSelectCategory={setActiveCategory}
            onOpenBuilder={() => handleNavigate('bundle-builder')}
          />

          {/* Architectural Runway Ticker */}
          <MarqueeTicker speed={35} />

          {/* 02 // Shop by Silhouette & Wash */}
          <CategoryGrid onSelectCategory={handleSelectCategoryAndScroll} />

          {/* 03 // 3D Boutique Hanging Garment Rail */}
          <GarmentRack3D
            onExplore={() => handleNavigate('catalog')}
            onQuickView={(prod) => setQuickViewProduct(prod)}
          />

          {/* 04 // Complete Apparel Catalog */}
          <ProductCatalog
            searchQuery={searchQuery}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onQuickView={(prod) => setQuickViewProduct(prod)}
            onSelectProduct={(prod) => setSelectedProduct(prod)}
          />

          {/* 05 // Interactive GSM Textile Weight & Collar Engineering */}
          <FabricGuideSection onShopWeight={() => handleNavigate('catalog')} />

          {/* 06 // Custom 2-Piece Rotation Studio (Save 15%) */}
          <LookbookBuilder />

          {/* 07 // Upcoming Limited Capsule Release */}
          <DropCountdown />

          {/* Reverse Runway Ticker */}
          <MarqueeTicker reverse speed={40} />

          {/* 08 // Atelier Craftsmanship & Click-to-Reveal Editorial */}
          <BrandStory />

          {/* 09 // Community Lookbook & Client Feedback */}
          <CommunityOrbit />
        </main>
      )}

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onSelectCategory={setActiveCategory}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      {/* Modals & Drawers */}
      <ProductQuickView
        product={quickViewProduct}
        isOpen={Boolean(quickViewProduct)}
        onClose={() => setQuickViewProduct(null)}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
        onSelectProduct={(prod) => setSelectedProduct(prod)}
      />

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

      <CartDrawer onOpenCheckout={() => setIsCheckoutOpen(true)} />

      <WishlistDrawer onQuickView={(prod) => setQuickViewProduct(prod)} />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

      <CustomerModal />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(prod) => setSelectedProduct(prod)}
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
