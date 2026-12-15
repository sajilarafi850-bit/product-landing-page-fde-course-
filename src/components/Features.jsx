import { features } from '../data/productData';
import { useScrollReveal } from '../hooks/useScrollReveal';

function FeatureIcon({ type }) {
  switch (type) {
    case 'anc':
      return (
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 3v18M8 7v10M16 7v10M4 10v4M20 10v4" strokeLinecap="round" />
        </svg>
      );
    case 'battery':
      return (
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="7" width="18" height="10" rx="2" />
          <path d="M22 10v4M11 9.5L8.5 13h3l-1 2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'sound':
      return (
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18V5l12-2v13" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      );
    case 'bluetooth':
    default:
      return (
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 7l10 10-5 5V2l5 5L7 17" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

function Features() {
  const [headerRef, headerVisible] = useScrollReveal();
  const [showcaseRef, showcaseVisible] = useScrollReveal();

  return (
    <section id="features" className="relative overflow-x-clip py-20 md:py-28">
      {/* Subtle Animated Background Accent */}
      <div
        className="animate-orb-drift pointer-events-none absolute top-1/2 -left-24 -z-10 h-80 w-80 rounded-full bg-neon-violet/20 blur-[110px]"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-[1180px] px-6">
        <div
          ref={headerRef}
          className={`reveal-item mx-auto mb-14 max-w-2xl text-center ${headerVisible ? 'is-visible' : ''}`}
        >
          <span className="mb-4 inline-block rounded-full border border-neon-violet/50 bg-neon-violet/20 px-4 py-1.5 text-xs font-bold tracking-widest text-neon-cyan uppercase">
            Signature Features
          </span>
          <h2 className="mb-4 font-display text-3xl leading-tight font-bold text-white sm:text-4xl md:text-5xl">
            Engineered for <span className="gradient-text-animated">Pure Immersion</span>
          </h2>
          <p className="text-base leading-relaxed text-[#c4c2de] sm:text-lg">
            Every detail of the Pulse X1 is tuned to deliver vibrant acoustics, effortless
            wireless freedom, and uninterrupted focus wherever you go.
          </p>
        </div>

        <div className="mb-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <article
              key={feature.id}
              style={{ transitionDelay: `${index * 80}ms` }}
              className={`reveal-item group relative overflow-hidden rounded-3xl border border-white/12 bg-white/[0.04] p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-white/25 hover:bg-white/[0.08] hover:shadow-[0_20px_48px_rgba(0,0,0,0.4)] ${
                headerVisible ? 'is-visible' : ''
              }`}
            >
              <div
                className="absolute top-0 right-0 left-0 h-1 transition-all duration-300 group-hover:h-1.5"
                style={{ background: feature.accent }}
                aria-hidden="true"
              />
              <div
                className="mb-5 flex h-13 w-13 items-center justify-center rounded-2xl text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                style={{ background: feature.accent }}
                aria-hidden="true"
              >
                <FeatureIcon type={feature.icon} />
              </div>
              <span className="mb-2 block text-xs font-bold tracking-wider text-neon-cyan uppercase">
                {feature.subtitle}
              </span>
              <h3 className="mb-3 font-display text-xl font-bold text-white transition-colors duration-200 group-hover:text-neon-cyan">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#c4c2de]">{feature.description}</p>
            </article>
          ))}
        </div>

        {/* Visual Product Showcase Banner with Animated Image */}
        <div
          ref={showcaseRef}
          className={`reveal-item group grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[28px] border border-white/14 bg-gradient-to-br from-white/[0.07] via-neon-violet/10 to-white/[0.03] p-6 backdrop-blur-md md:grid-cols-12 md:p-8 ${
            showcaseVisible ? 'is-visible' : ''
          }`}
        >
          <div className="relative overflow-hidden rounded-2xl md:col-span-6">
            <img
              src="/images/headphones-neon.jpg"
              alt="Close-up of wireless headphones earcups under vibrant neon blue and magenta studio lighting"
              className="animate-ken-burns aspect-[16/10] w-full rounded-2xl object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div
              className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/15"
              aria-hidden="true"
            />
          </div>
          <div className="md:col-span-6 md:pl-4">
            <span className="mb-3 inline-block text-xs font-bold tracking-widest text-neon-pink uppercase">
              Acoustic Architecture
            </span>
            <h3 className="mb-4 font-display text-2xl leading-snug font-bold text-white sm:text-3xl">
              Designed to Stand Out.{' '}
              <span className="gradient-text-animated">Tuned to Disappear.</span>
            </h3>
            <p className="text-base leading-relaxed text-[#c4c2de]">
              Sculpted earcups isolate outside noise passively before our adaptive
              six-mic ANC array even kicks in, while breathable cloud-foam cushions keep
              long listening sessions effortless.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;
