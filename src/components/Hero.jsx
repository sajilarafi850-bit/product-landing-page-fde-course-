import { useEffect, useState } from 'react';
import { productInfo } from '../data/productData';

function Hero({ selectedFinish, onSelectFinish, onBuyClick }) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const phrases = productInfo.rotatingPhrases;

  // Cycle hero headline phrase smoothly every 3 seconds
  useEffect(() => {
    const intervalId = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }, 3000);

    return () => clearInterval(intervalId);
  }, [phrases.length]);

  return (
    <section id="top" className="relative overflow-x-clip pt-12 pb-20 md:pt-20 md:pb-28">
      {/* Dynamic Finish-Reactive Background Orbs */}
      <div
        className="animate-orb-float pointer-events-none absolute -top-16 left-1/4 -z-10 h-80 w-80 rounded-full opacity-60 blur-[110px] transition-colors duration-700"
        style={{ background: selectedFinish.glow }}
        aria-hidden="true"
      />
      <div
        className="animate-orb-drift pointer-events-none absolute right-6 bottom-0 -z-10 h-96 w-96 rounded-full bg-neon-cyan/20 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Product Copy & CTA */}
        <div className="lg:col-span-6">
          <span className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold tracking-wider text-neon-cyan uppercase backdrop-blur-md">
            <span className="h-2 w-2 animate-ping rounded-full bg-neon-pink" aria-hidden="true" />
            New Release • Spatial Hi-Res Audio
          </span>

          <h1 className="mb-5 font-display text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
            {productInfo.name}
            <span className="mt-2 block text-3xl sm:text-4xl lg:text-[2.85rem]">
              Feel Every Beat.
            </span>
            {/* Animated Text Transitioning Slot */}
            <span className="mt-1 block min-h-[1.25em] overflow-hidden text-3xl sm:text-4xl lg:text-[2.85rem]">
              <span
                key={phrases[phraseIndex]}
                className="gradient-text-animated animate-text-swap inline-block"
              >
                {phrases[phraseIndex]}
              </span>
            </span>
          </h1>

          <p className="mb-7 max-w-xl text-base leading-relaxed text-[#c4c2de] sm:text-lg">
            {productInfo.description}
          </p>

          {/* Finish Selector with Animated Name Transition */}
          <div className="mb-7 flex flex-wrap items-center gap-4">
            <span className="text-sm text-[#c4c2de]">
              Finish:{' '}
              <strong
                key={selectedFinish.id}
                className="animate-text-swap inline-block font-semibold text-white"
              >
                {selectedFinish.name}
              </strong>
            </span>
            <div className="flex items-center gap-3" role="radiogroup" aria-label="Choose headphone finish">
              {productInfo.finishes.map((finish) => {
                const isSelected = finish.id === selectedFinish.id;
                return (
                  <button
                    key={finish.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    aria-label={finish.name}
                    className={`h-8 w-8 cursor-pointer rounded-full border-2 transition-all duration-300 ${
                      isSelected
                        ? 'scale-115 border-white shadow-[0_0_18px_rgba(255,255,255,0.45)]'
                        : 'border-white/25 opacity-80 hover:scale-110 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: finish.swatch }}
                    onClick={() => onSelectFinish(finish)}
                  />
                );
              })}
            </div>
          </div>

          {/* Price & Primary Actions */}
          <div className="mb-6 flex flex-wrap items-baseline gap-3.5">
            <span className="font-display text-4xl font-bold text-white">{productInfo.price}</span>
            <span className="text-lg text-[#8e8bb3] line-through">{productInfo.originalPrice}</span>
            <span className="rounded-full border border-neon-cyan/30 bg-neon-cyan/10 px-3 py-1 text-xs font-bold text-neon-cyan">
              Free Express Shipping
            </span>
          </div>

          <div className="mb-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              className="group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-neon-pink to-neon-coral px-8 py-4 text-base font-bold text-white shadow-[0_12px_32px_rgba(255,46,147,0.4)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(255,46,147,0.58)]"
              onClick={onBuyClick}
            >
              <span
                className="animate-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                aria-hidden="true"
              />
              <span className="relative">Buy Now — {productInfo.price}</span>
            </button>
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/12"
            >
              Explore Features
            </a>
          </div>

          {/* Quick Trust Highlights */}
          <div className="inline-flex flex-wrap items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 backdrop-blur-md sm:gap-7">
            <div>
              <strong className="block font-display text-xl font-bold text-white">
                {productInfo.rating} ★
              </strong>
              <span className="text-xs text-[#8e8bb3]">{productInfo.reviewCount} Reviews</span>
            </div>
            <div className="h-8 w-px bg-white/15" aria-hidden="true" />
            <div>
              <strong className="block font-display text-xl font-bold text-white">45 hrs</strong>
              <span className="text-xs text-[#8e8bb3]">ANC Battery</span>
            </div>
            <div className="h-8 w-px bg-white/15" aria-hidden="true" />
            <div>
              <strong className="block font-display text-xl font-bold text-white">-48 dB</strong>
              <span className="text-xs text-[#8e8bb3]">Hybrid ANC</span>
            </div>
          </div>
        </div>

        {/* Right Column: Large High-Impact Animated Product Image */}
        <div className="relative flex justify-center lg:col-span-6">
          {/* Pulsing Glow Aura behind Headphones */}
          <div
            className="animate-pulse-glow pointer-events-none absolute inset-4 rounded-[36px] blur-3xl transition-all duration-700"
            style={{ background: selectedFinish.glow }}
            aria-hidden="true"
          />

          <div className="animate-float-slow group relative w-full max-w-[520px]">
            <div className="relative overflow-hidden rounded-[30px] border border-white/15 bg-gradient-to-br from-white/10 to-white/[0.02] p-2.5 shadow-[0_24px_64px_rgba(0,0,0,0.55)] backdrop-blur-md transition-transform duration-500 group-hover:scale-[1.02]">
              <div className="relative overflow-hidden rounded-[22px]">
                <img
                  key={selectedFinish.id}
                  src={selectedFinish.image}
                  alt={selectedFinish.imageAlt}
                  className="animate-modal-in aspect-[4/4.2] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Soft sheen overlay on hover */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-bg-dark/35 via-transparent to-white/10 opacity-80 transition-opacity duration-500 group-hover:opacity-40"
                  aria-hidden="true"
                />
              </div>

              {/* Finish Photo Thumbnail Switcher */}
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {productInfo.finishes.map((finish) => {
                  const isSelected = finish.id === selectedFinish.id;
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      onClick={() => onSelectFinish(finish)}
                      aria-label={`Preview ${finish.name}`}
                      className={`group/thumb relative cursor-pointer overflow-hidden rounded-xl border transition-all duration-300 ${
                        isSelected
                          ? 'border-neon-cyan shadow-[0_0_16px_rgba(0,229,255,0.35)]'
                          : 'border-white/10 opacity-70 hover:border-white/35 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={finish.image}
                        alt={finish.name}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover/thumb:scale-105"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Animated Floating Spec Badges */}
            <div className="animate-float-badge absolute top-5 left-3 flex items-center gap-2 rounded-full border border-white/20 bg-bg-dark/80 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-xl sm:-left-5 sm:text-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-neon-cyan shadow-[0_0_10px_#00e5ff]" aria-hidden="true" />
              45mm Titanium Drivers
            </div>
            <div className="animate-float-badge-delayed absolute right-3 bottom-24 rounded-full border border-white/20 bg-bg-dark/80 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-xl sm:-right-4 sm:bottom-28 sm:text-sm">
              10 min charge → 6 hrs play
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
