import { productInfo, testimonials } from '../data/productData';
import { useScrollReveal } from '../hooks/useScrollReveal';

function Testimonials({ onBuyClick }) {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="reviews" className="relative overflow-x-clip py-20 md:py-28">
      {/* Ambient Background Orb */}
      <div
        className="animate-orb-drift pointer-events-none absolute bottom-12 left-1/3 -z-10 h-80 w-80 rounded-full bg-neon-pink/15 blur-[120px]"
        aria-hidden="true"
      />

      <div ref={sectionRef} className="mx-auto w-full max-w-[1180px] px-6">
        <div
          className={`reveal-item mx-auto mb-14 max-w-2xl text-center ${isVisible ? 'is-visible' : ''}`}
        >
          <span className="mb-4 inline-block rounded-full border border-neon-violet/50 bg-neon-violet/20 px-4 py-1.5 text-xs font-bold tracking-widest text-neon-cyan uppercase">
            Customer Reviews
          </span>
          <h2 className="mb-4 font-display text-3xl leading-tight font-bold text-white sm:text-4xl md:text-5xl">
            Loved by <span className="gradient-text-animated">Listeners Everywhere</span>
          </h2>
          <p className="text-base leading-relaxed text-[#c4c2de] sm:text-lg">
            Rated {productInfo.rating}/5 across {productInfo.reviewCount} verified audio
            enthusiasts, creators, and daily commuters.
          </p>
        </div>

        <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((review, index) => (
            <article
              key={review.id}
              style={{ transitionDelay: `${index * 100}ms` }}
              className={`reveal-item flex flex-col justify-between rounded-3xl border border-white/12 bg-white/[0.04] p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:bg-white/[0.08] ${
                isVisible ? 'is-visible' : ''
              }`}
            >
              <div>
                <div
                  className="mb-4 text-lg tracking-widest text-neon-amber"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {'★'.repeat(review.rating)}
                </div>
                <p className="mb-6 text-sm leading-relaxed text-[#d9d7ee] sm:text-base">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3.5 border-t border-white/10 pt-5">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold text-white shadow-md"
                  style={{ background: review.avatarColor }}
                  aria-hidden="true"
                >
                  {review.initials}
                </div>
                <div>
                  <strong className="block text-sm font-bold text-white">{review.name}</strong>
                  <span className="text-xs text-[#8e8bb3]">{review.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Vibrant Animated Final CTA Banner */}
        <div
          style={{ transitionDelay: '180ms' }}
          className={`reveal-item relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[28px] border border-white/20 bg-gradient-to-r from-neon-pink/25 via-neon-violet/30 to-neon-cyan/20 p-8 shadow-[0_24px_64px_rgba(0,0,0,0.45)] backdrop-blur-md md:flex-row md:items-center md:p-11 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div
            className="animate-orb-float pointer-events-none absolute -top-20 -right-16 h-60 w-60 rounded-full bg-neon-cyan/25 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative max-w-xl">
            <h3 className="mb-2.5 font-display text-2xl font-bold text-white sm:text-3xl">
              Ready to Upgrade Your Everyday Sound?
            </h3>
            <p className="text-sm leading-relaxed text-[#d9d7ee] sm:text-base">
              Order your {productInfo.name} today with free express delivery and a
              30-day risk-free listening trial.
            </p>
          </div>
          <button
            type="button"
            className="group relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-neon-pink to-neon-coral px-8 py-4 text-base font-bold text-white shadow-[0_12px_32px_rgba(255,46,147,0.45)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_rgba(255,46,147,0.62)]"
            onClick={onBuyClick}
          >
            <span
              className="animate-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              aria-hidden="true"
            />
            <span className="relative">Buy Now — {productInfo.price}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
