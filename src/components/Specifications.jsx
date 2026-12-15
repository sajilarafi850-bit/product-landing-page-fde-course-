import { productInfo, specifications } from '../data/productData';
import { useScrollReveal } from '../hooks/useScrollReveal';

function Specifications({ onBuyClick }) {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section id="specs" className="relative overflow-x-clip py-20 md:py-28">
      {/* Ambient Background Glow */}
      <div
        className="animate-orb-float pointer-events-none absolute top-1/4 -right-24 -z-10 h-96 w-96 rounded-full bg-neon-cyan/15 blur-[120px]"
        aria-hidden="true"
      />

      <div ref={sectionRef} className="mx-auto w-full max-w-[1180px] px-6">
        <div
          className={`reveal-item mx-auto mb-14 max-w-2xl text-center ${isVisible ? 'is-visible' : ''}`}
        >
          <span className="mb-4 inline-block rounded-full border border-neon-violet/50 bg-neon-violet/20 px-4 py-1.5 text-xs font-bold tracking-widest text-neon-cyan uppercase">
            Technical Specs
          </span>
          <h2 className="mb-4 font-display text-3xl leading-tight font-bold text-white sm:text-4xl md:text-5xl">
            Built with <span className="gradient-text-animated">Studio Precision</span>
          </h2>
          <p className="text-base leading-relaxed text-[#c4c2de] sm:text-lg">
            From aerospace-grade aluminum hinges to ultra-efficient Bluetooth 5.4,
            every component is selected for acoustic accuracy and lasting durability.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Vibrant Highlight Summary Card */}
          <aside
            className={`reveal-item group rounded-[28px] border border-white/15 bg-gradient-to-br from-neon-violet/20 via-bg-surface/90 to-neon-pink/15 p-7 shadow-[0_20px_50px_rgba(0,0,0,0.4)] backdrop-blur-md lg:col-span-5 ${
              isVisible ? 'is-visible' : ''
            }`}
          >
            <div className="relative mb-6 overflow-hidden rounded-2xl border border-white/15">
              <img
                src="/images/headphones-case.jpg"
                alt="Wireless headphones resting inside their protective hard-shell travel case"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                loading="lazy"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-dark/60 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            <span className="mb-2.5 inline-block rounded-full bg-neon-pink/20 px-3 py-1 text-xs font-bold tracking-wider text-neon-pink uppercase">
              In The Box
            </span>
            <h3 className="mb-4 font-display text-2xl font-bold text-white">
              Everything You Need to Listen Immediately
            </h3>
            <ul className="mb-7 space-y-2.5 text-sm text-[#c4c2de]">
              {[
                'Pulse X1 Wireless Over-Ear Headphones',
                'Hard-Shell Velvet Travel Case',
                'Braided USB-C Fast Charging Cable',
                '3.5mm Gold-Plated Audio Cable',
                '2-Year Pulse Care Warranty',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-neon-cyan" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between gap-4 border-t border-white/12 pt-5">
              <div>
                <span className="block text-xs text-[#8e8bb3]">Starting at</span>
                <strong className="font-display text-2xl font-bold text-white">
                  {productInfo.price}
                </strong>
              </div>
              <button
                type="button"
                className="inline-flex cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-neon-pink to-neon-coral px-7 py-3 text-sm font-bold text-white shadow-[0_10px_28px_rgba(255,46,147,0.4)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
                onClick={onBuyClick}
              >
                Buy Now
              </button>
            </div>
          </aside>

          {/* Clean Specifications Table */}
          <div
            style={{ transitionDelay: '120ms' }}
            className={`reveal-item rounded-[28px] border border-white/12 bg-white/[0.04] p-6 backdrop-blur-md sm:p-8 lg:col-span-7 ${
              isVisible ? 'is-visible' : ''
            }`}
          >
            <dl className="divide-y divide-white/10">
              {specifications.map((spec) => (
                <div
                  key={spec.label}
                  className="group flex flex-col justify-between gap-1.5 py-4 transition-colors duration-200 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-4"
                >
                  <dt className="text-sm font-semibold text-[#8e8bb3] transition-colors duration-200 group-hover:text-neon-cyan">
                    {spec.label}
                  </dt>
                  <dd className="text-sm font-semibold text-white sm:text-right sm:text-base">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Specifications;
