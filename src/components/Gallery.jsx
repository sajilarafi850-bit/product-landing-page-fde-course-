import { useState } from 'react';
import { galleryImages } from '../data/productData';
import { useScrollReveal } from '../hooks/useScrollReveal';

function Gallery() {
  const [sectionRef, isVisible] = useScrollReveal();
  const [activeImage, setActiveImage] = useState(null);

  return (
    <section id="gallery" className="relative overflow-x-clip py-20 md:py-28">
      {/* Ambient Background Glow */}
      <div
        className="animate-orb-float pointer-events-none absolute top-1/3 -left-20 -z-10 h-80 w-80 rounded-full bg-neon-pink/15 blur-[120px]"
        aria-hidden="true"
      />

      <div ref={sectionRef} className="mx-auto w-full max-w-[1180px] px-6">
        <div
          className={`reveal-item mx-auto mb-14 max-w-2xl text-center ${isVisible ? 'is-visible' : ''}`}
        >
          <span className="mb-4 inline-block rounded-full border border-neon-violet/50 bg-neon-violet/20 px-4 py-1.5 text-xs font-bold tracking-widest text-neon-cyan uppercase">
            Visual Gallery
          </span>
          <h2 className="mb-4 font-display text-3xl leading-tight font-bold text-white sm:text-4xl md:text-5xl">
            Every Angle, <span className="gradient-text-animated">Pure Vibrance</span>
          </h2>
          <p className="text-base leading-relaxed text-[#c4c2de] sm:text-lg">
            Explore the bold finishes, studio acoustics, and everyday comfort of the Pulse X1.
            Click any shot to inspect it up close.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
          {galleryImages.map((item, index) => (
            <button
              key={item.id}
              type="button"
              style={{ transitionDelay: `${index * 70}ms` }}
              onClick={() => setActiveImage(item)}
              className={`reveal-item group relative cursor-pointer overflow-hidden rounded-[26px] border border-white/14 bg-white/[0.04] text-left shadow-[0_16px_40px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1.5 hover:border-neon-cyan/50 hover:shadow-[0_24px_56px_rgba(0,229,255,0.18)] ${
                item.span
              } ${isVisible ? 'is-visible' : ''}`}
            >
              <div className="relative h-64 w-full overflow-hidden sm:h-72">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                {/* Gradient Overlay */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-bg-dark/90 via-bg-dark/25 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-75"
                  aria-hidden="true"
                />
                {/* Caption */}
                <div className="absolute right-0 bottom-0 left-0 p-5 transition-transform duration-300 group-hover:-translate-y-1">
                  <span className="mb-1.5 inline-block rounded-full border border-white/20 bg-bg-dark/70 px-3 py-0.5 text-[11px] font-bold tracking-wider text-neon-cyan uppercase backdrop-blur-md">
                    {item.tag}
                  </span>
                  <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                    {item.title}
                  </h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080714]/85 p-5 backdrop-blur-lg"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.title}
          onClick={() => setActiveImage(null)}
        >
          <div
            className="animate-modal-in relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/20 bg-bg-surface shadow-[0_28px_80px_rgba(0,0,0,0.7)]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="max-h-[75vh] w-full object-cover"
            />
            <div className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-4">
              <div>
                <span className="text-xs font-bold tracking-wider text-neon-cyan uppercase">
                  {activeImage.tag}
                </span>
                <h3 className="font-display text-lg font-bold text-white">
                  {activeImage.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveImage(null)}
                className="cursor-pointer rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;
