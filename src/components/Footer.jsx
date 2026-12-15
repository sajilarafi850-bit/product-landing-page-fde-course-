import { productInfo } from '../data/productData';

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-bg-dark/80 pt-14 pb-10 backdrop-blur-md">
      <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-10 px-6 pb-12 sm:grid-cols-2 md:grid-cols-4">
        <div className="sm:col-span-2">
          <a
            href="#top"
            className="gradient-text-animated mb-3 inline-block font-display text-2xl font-bold tracking-wider"
          >
            {productInfo.brand}
          </a>
          <p className="max-w-sm text-sm leading-relaxed text-[#8e8bb3]">
            Bold acoustic design for listeners who refuse to settle for ordinary sound.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 text-sm">
          <h4 className="mb-1 font-display font-bold text-white">Product</h4>
          <a href="#top" className="text-[#8e8bb3] transition-colors hover:text-white">
            Overview
          </a>
          <a href="#features" className="text-[#8e8bb3] transition-colors hover:text-white">
            Features
          </a>
          <a href="#gallery" className="text-[#8e8bb3] transition-colors hover:text-white">
            Gallery
          </a>
          <a href="#specs" className="text-[#8e8bb3] transition-colors hover:text-white">
            Specifications
          </a>
          <a href="#reviews" className="text-[#8e8bb3] transition-colors hover:text-white">
            Customer Reviews
          </a>
        </div>

        <div className="flex flex-col gap-2.5 text-sm">
          <h4 className="mb-1 font-display font-bold text-white">Support</h4>
          <a href="#specs" className="text-[#8e8bb3] transition-colors hover:text-white">
            2-Year Warranty
          </a>
          <a href="#specs" className="text-[#8e8bb3] transition-colors hover:text-white">
            What&apos;s in the Box
          </a>
          <a href="#reviews" className="text-[#8e8bb3] transition-colors hover:text-white">
            30-Day Trial
          </a>
          <a href="#top" className="text-[#8e8bb3] transition-colors hover:text-white">
            Back to Top
          </a>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[1180px] flex-col items-center justify-between gap-3 border-t border-white/10 px-6 pt-6 text-xs text-[#8e8bb3] sm:flex-row">
        <p>&copy; {new Date().getFullYear()} Pulse Audio Inc. All rights reserved.</p>
        <p>
          Product photos by{' '}
          <a
            href="https://unsplash.com/@amanz"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#c4c2de] underline underline-offset-2 transition-colors hover:text-neon-cyan"
          >
            Amanz
          </a>
          ,{' '}
          <a
            href="https://unsplash.com/@cdx2"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#c4c2de] underline underline-offset-2 transition-colors hover:text-neon-cyan"
          >
            C D-X
          </a>
          ,{' '}
          <a
            href="https://unsplash.com/@ervorocks"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#c4c2de] underline underline-offset-2 transition-colors hover:text-neon-cyan"
          >
            Ervo Rocks
          </a>
          ,{' '}
          <a
            href="https://unsplash.com/@ninjason"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#c4c2de] underline underline-offset-2 transition-colors hover:text-neon-cyan"
          >
            Jason Leung
          </a>
          , and{' '}
          <a
            href="https://unsplash.com/@leecampbell"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#c4c2de] underline underline-offset-2 transition-colors hover:text-neon-cyan"
          >
            Lee Campbell
          </a>{' '}
          on{' '}
          <a
            href="https://unsplash.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#c4c2de] underline underline-offset-2 transition-colors hover:text-neon-cyan"
          >
            Unsplash
          </a>{' '}
          (Unsplash License)
        </p>
      </div>
    </footer>
  );
}

export default Footer;
