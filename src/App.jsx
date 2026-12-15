import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Gallery from './components/Gallery';
import Specifications from './components/Specifications';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import MusicNotesBackground from './components/MusicNotesBackground';
import { productInfo } from './data/productData';

function App() {
  const [selectedFinish, setSelectedFinish] = useState(productInfo.finishes[0]);
  const [showOrderModal, setShowOrderModal] = useState(false);

  const handleBuyClick = () => {
    setShowOrderModal(true);
  };

  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-bg-dark text-white selection:bg-neon-pink/40 selection:text-white">
      {/* Global Ambient Animated Background Layer */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="bg-neon-grid absolute inset-0 opacity-60" />
        <div className="animate-orb-float absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full bg-neon-pink/20 blur-[120px]" />
        <div className="animate-orb-drift absolute top-1/3 -right-28 h-[500px] w-[500px] rounded-full bg-neon-violet/25 blur-[130px]" />
        <div className="animate-orb-float absolute -bottom-36 left-1/3 h-[420px] w-[420px] rounded-full bg-neon-cyan/15 blur-[120px]" />
      </div>

      {/* Flowing Musical Notes Background Wave */}
      <MusicNotesBackground />

      <div className="relative z-10">
        <Navbar onBuyClick={handleBuyClick} />

        <main>
          <Hero
            selectedFinish={selectedFinish}
            onSelectFinish={setSelectedFinish}
            onBuyClick={handleBuyClick}
          />
          <Features />
          <Gallery />
          <Specifications onBuyClick={handleBuyClick} />
          <Testimonials onBuyClick={handleBuyClick} />
        </main>

        <Footer />
      </div>

      {showOrderModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080714]/80 p-5 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-modal-title"
          onClick={() => setShowOrderModal(false)}
        >
          <div
            className="animate-modal-in w-full max-w-md rounded-3xl border border-white/15 bg-gradient-to-br from-[#1b173d] to-[#110f28] p-8 text-center shadow-[0_24px_64px_rgba(0,0,0,0.6)]"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="mb-3.5 inline-block rounded-full bg-neon-cyan/15 px-3.5 py-1.5 text-xs font-bold tracking-wider text-neon-cyan uppercase">
              Added to Bag
            </span>
            <h3 id="order-modal-title" className="mb-2.5 font-display text-2xl font-bold text-white">
              {productInfo.name}
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-[#c4c2de]">
              Great choice! Your headphones in <strong className="text-white">{selectedFinish.name}</strong> are
              ready with free express shipping and a 30-day trial.
            </p>
            <div className="mb-6 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 font-semibold">
              <span className="flex items-center gap-2.5">
                <span
                  className="inline-block h-3.5 w-3.5 rounded-full"
                  style={{ backgroundColor: selectedFinish.swatch }}
                />
                {selectedFinish.name}
              </span>
              <span className="font-display text-xl text-neon-cyan">{productInfo.price}</span>
            </div>
            <button
              type="button"
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-neon-pink to-neon-coral px-8 py-3.5 text-base font-bold text-white shadow-[0_12px_32px_rgba(255,46,147,0.38)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
              onClick={() => setShowOrderModal(false)}
            >
              Continue Exploring
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
