import { useState } from 'react';
import { productInfo } from '../data/productData';

function Navbar({ onBuyClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-bg-dark/75 backdrop-blur-xl">
      <div className="mx-auto flex h-20 w-full max-w-[1180px] items-center justify-between px-6">
        <a
          href="#top"
          className="group inline-flex items-center gap-3 font-display text-xl font-bold tracking-wider text-white"
          aria-label="Pulse X1 Home"
        >
          <span
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-neon-pink via-neon-violet to-neon-cyan text-white shadow-[0_0_24px_rgba(124,58,237,0.45)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M4 14v-2a8 8 0 0 1 16 0v2" strokeLinecap="round" />
              <rect x="2" y="13" width="4" height="7" rx="2" fill="currentColor" />
              <rect x="18" y="13" width="4" height="7" rx="2" fill="currentColor" />
            </svg>
          </span>
          <span className="transition-colors duration-200 group-hover:text-neon-cyan">
            {productInfo.brand}
          </span>
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 transition hover:bg-white/10 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span
            className={`h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
              menuOpen ? 'translate-y-2 rotate-45' : ''
            }`}
          />
          <span
            className={`h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
              menuOpen ? '-translate-y-2 -rotate-45' : ''
            }`}
          />
        </button>

        {/* Desktop & Mobile Navigation */}
        <nav
          className={`${
            menuOpen ? 'flex' : 'hidden'
          } absolute top-20 right-0 left-0 flex-col items-center gap-5 border-b border-white/10 bg-bg-dark/95 px-6 py-7 backdrop-blur-xl md:static md:flex md:flex-row md:gap-8 md:border-none md:bg-transparent md:p-0`}
          aria-label="Primary navigation"
        >
          <a
            href="#features"
            className="text-sm font-medium text-[#c4c2de] transition-colors duration-200 hover:text-white"
            onClick={handleNavClick}
          >
            Features
          </a>
          <a
            href="#gallery"
            className="text-sm font-medium text-[#c4c2de] transition-colors duration-200 hover:text-white"
            onClick={handleNavClick}
          >
            Gallery
          </a>
          <a
            href="#specs"
            className="text-sm font-medium text-[#c4c2de] transition-colors duration-200 hover:text-white"
            onClick={handleNavClick}
          >
            Specifications
          </a>
          <a
            href="#reviews"
            className="text-sm font-medium text-[#c4c2de] transition-colors duration-200 hover:text-white"
            onClick={handleNavClick}
          >
            Reviews
          </a>
          <button
            type="button"
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-neon-pink to-neon-coral px-6 py-2.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(255,46,147,0.38)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(255,46,147,0.55)] hover:brightness-110"
            onClick={() => {
              handleNavClick();
              onBuyClick();
            }}
          >
            Buy Now
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
