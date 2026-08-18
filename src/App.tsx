/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { StoreConfig, SamsungProduct } from './types';
import { initialStoreConfig } from './data/storeConfig';
import { samsungProducts } from './data/products';

import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { ChannelHub } from './components/ChannelHub';
import { TrustBar } from './components/TrustBar';
import { ProductGrid } from './components/ProductGrid';
import { TradeInSimulator } from './components/TradeInSimulator';
import { FormsSection } from './components/FormsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { FloatingChannelBar } from './components/FloatingChannelBar';
import { ProductDetailModal } from './components/ProductDetailModal';
import { StoreConfigModal } from './components/StoreConfigModal';

export default function App() {
  const [storeConfig, setStoreConfig] = useState<StoreConfig>(() => {
    try {
      const saved = localStorage.getItem('samsung_galaxy_store_config');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.whatsappNumber === '5511987654321') {
          parsed.whatsappNumber = '5511965770121';
          parsed.phoneDisplay = '(11) 96577-0121';
        }
        if (!parsed.instagramUrl || parsed.instagramUrl === 'https://instagram.com/samsungbrasil') {
          parsed.instagramUrl = 'https://www.instagram.com/samsungbrasil/';
        }
        if (!parsed.facebookUrl || parsed.facebookUrl === 'https://facebook.com/SamsungBrasil') {
          parsed.facebookUrl = 'https://www.facebook.com/SamsungGlobal';
        }
        if (!parsed.shopeeUrl || parsed.shopeeUrl === 'https://shopee.com.br/search?keyword=samsung%20galaxy') {
          parsed.shopeeUrl = 'https://shopee.com.br/samsung.oficialstore?entryPoint=ShopBySearch&searchKeyword=celulares%20samsung';
        }
        if (!parsed.mercadoLivreUrl || parsed.mercadoLivreUrl === 'https://lista.mercadolivre.com.br/celulares-telefones/celulares-smartphones/samsung/') {
          parsed.mercadoLivreUrl = 'https://www.mercadolivre.com.br/loja/samsung#origin=search_intervention&tracking_id=35267a54-1895-4bd9-af7d-e7298131abb4';
        }
        if (!parsed.googleFormsUrl || parsed.googleFormsUrl.includes('1FAIpQLSc-custom') || parsed.googleFormsUrl.includes('1FAIpQLSfS4-j3VSTRERJSog06kMhDSGE11LmOpUP4vaOFUh6lDLuFlw') || parsed.googleFormsUrl.includes('1FAIpQLSdjbiskXL')) {
          parsed.googleFormsUrl = 'https://docs.google.com/forms/d/1jMZ0x5GmKVTlkYJYvV7mvQF6O2k5ZxYJqHIJDLXeJpg/edit';
        }
        return { ...initialStoreConfig, ...parsed };
      }
    } catch {
      // ignore
    }
    return initialStoreConfig;
  });

  const [configModalOpen, setConfigModalOpen] = useState(false);
  const [selectedProductForDetails, setSelectedProductForDetails] = useState<SamsungProduct | null>(null);

  const handleSaveConfig = (newConfig: StoreConfig) => {
    setStoreConfig(newConfig);
    try {
      localStorage.setItem('samsung_galaxy_store_config', JSON.stringify(newConfig));
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-blue-600 selection:text-white">
      {/* Top Header & Navigation */}
      <Navbar
        config={storeConfig}
        onOpenConfigModal={() => setConfigModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Showcase Section */}
        <HeroBanner config={storeConfig} />

        {/* 2. Direct 6 Channels Spotlight (Facebook, Instagram, WhatsApp, Mercado Livre, Forms, Shopee) */}
        <ChannelHub config={storeConfig} />

        {/* 3. Reassurance & Trust Badges */}
        <TrustBar />

        {/* 4. Complete Samsung Smartphone Catalog with Filters & Fast Channel Buy */}
        <ProductGrid
          products={samsungProducts}
          config={storeConfig}
          onOpenDetails={(product) => setSelectedProductForDetails(product)}
        />

        {/* 5. Trade-In Simulator (Troca Smart Samsung) */}
        <TradeInSimulator config={storeConfig} />

        {/* 6. Forms Section (Official Google Forms CTA) */}
        <FormsSection config={storeConfig} />

        {/* 7. Verified Customer Reviews & Social Proof */}
        <ReviewsSection />

        {/* 8. Frequently Asked Questions */}
        <FAQSection config={storeConfig} />
      </main>

      {/* Footer */}
      <Footer
        config={storeConfig}
        onOpenConfigModal={() => setConfigModalOpen(true)}
      />

      {/* Floating Action Speed Dial for Fast Channel Access */}
      <FloatingChannelBar config={storeConfig} />

      {/* Modals */}
      <ProductDetailModal
        product={selectedProductForDetails}
        config={storeConfig}
        onClose={() => setSelectedProductForDetails(null)}
      />

      <StoreConfigModal
        isOpen={configModalOpen}
        onClose={() => setConfigModalOpen(false)}
        config={storeConfig}
        onSave={handleSaveConfig}
      />
    </div>
  );
}
