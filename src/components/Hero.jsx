import { Download, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioContent, profileMeta } from '../data/portfolioData';

export default function Hero() {
  const { lang } = useLanguage();
  const t = portfolioContent[lang].hero;

  return (
    <section
      id="home"
      className="relative flex min-h-0 flex-1 items-center overflow-hidden bg-[#0E1111] pb-6 pt-6 lg:pb-0 lg:pt-0"
    >
      {/* Subtle architectural corner grids matching design.jpeg */}
      <div
        aria-hidden="true"
        className="corner-grid pointer-events-none absolute left-0 top-0 h-44 w-44 opacity-60 [mask-image:radial-gradient(ellipse_at_top_left,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="corner-grid pointer-events-none absolute bottom-0 right-0 h-44 w-44 opacity-60 [mask-image:radial-gradient(ellipse_at_bottom_right,black_30%,transparent_75%)]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:h-full lg:grid-cols-12 lg:gap-6 lg:px-8">
        {/* Left Content Column */}
        <div className="z-10 flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:py-4 lg:text-left">
          {/* 1. Framed greeting tag */}
          <div
            style={{ animationDelay: '60ms' }}
            className="hero-enter relative mb-5 inline-block border border-white/25 px-4 py-1.5 text-xs font-semibold tracking-wide text-white sm:text-sm"
          >
            <span
              aria-hidden="true"
              className="absolute -left-1.5 -top-1.5 h-2.5 w-2.5 bg-[#B4F000]"
            />
            <span
              aria-hidden="true"
              className="absolute -right-1.5 -top-1.5 h-2.5 w-2.5 bg-[#B4F000]"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 -left-1.5 h-2.5 w-2.5 bg-[#B4F000]"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 -right-1.5 h-2.5 w-2.5 bg-[#B4F000]"
            />
            {t.greeting}
          </div>

          {/* 2. Two-line headline */}
          <h1
            style={{ animationDelay: '160ms' }}
            className="hero-enter font-display text-3xl font-extrabold leading-[1.16] tracking-tight text-white sm:text-4xl lg:text-[2.45rem] xl:text-[2.85rem]"
          >
            <span className="block sm:whitespace-nowrap">{t.headlineLine1}</span>
            <span className="block text-[#F8FAFC] sm:whitespace-nowrap">
              {t.headlineLine2}
            </span>
          </h1>

          {/* 3. Bio paragraph */}
          <p
            style={{ animationDelay: '260ms' }}
            className="hero-enter mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-[#A1A9A9] lg:mx-0 xl:text-base"
          >
            {t.bio}
          </p>

          {/* 4. Primary & Secondary CTAs */}
          <div
            style={{ animationDelay: '360ms' }}
            className="hero-enter mt-6 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start"
          >
            <a
              href="#projects"
              className="group inline-flex min-h-11 cursor-pointer items-center gap-3 rounded-full bg-white py-1.5 pl-5 pr-2 text-sm font-semibold text-[#0E1111] transition-colors duration-200 hover:bg-[#B4F000] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4F000]"
            >
              <span>{t.ctaPrimary}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0E1111] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
              </span>
            </a>

            <a
              href={profileMeta.cvPath}
              download="CV-Bagui-Serge.pdf"
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#B4F000] bg-transparent px-5 py-2.5 text-sm font-semibold text-[#B4F000] transition-colors duration-200 hover:bg-[#B4F000] hover:text-[#0E1111] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4F000]"
            >
              <Download className="h-4 w-4" />
              <span>{t.ctaSecondary}</span>
            </a>
          </div>
        </div>

        {/* Right Portrait Column */}
        <div className="relative mx-auto flex w-full max-w-md items-end justify-center self-end lg:col-span-5 lg:h-full lg:max-w-none">
          <div className="relative flex w-full max-w-[440px] items-end justify-center pt-4 lg:h-full lg:max-w-[480px] lg:pt-2">
            {/* Organic Lime Blob SVG behind portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-1/2 max-h-[86%] w-[94%] -translate-x-1/2"
            >
              <svg
                viewBox="0 0 460 440"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ animationDelay: '0ms' }}
                className="hero-blob-enter h-auto w-full"
              >
                <path
                  d="M28 195C34 150 56 112 88 86"
                  stroke="#F8FAFC"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                <path
                  d="M235 34C320 28 416 74 426 172C436 270 374 374 268 404C162 434 52 384 34 282C16 180 78 96 156 54C182 40 208 36 235 34Z"
                  fill="#B4F000"
                />
              </svg>
            </div>

            {/* Portrait Image with exact natural 3:4 dimensions (864x1152 -> zero CLS) */}
            <img
              src="./images/hero-portrait.png?v=2"
              alt={t.portraitAlt}
              width={864}
              height={1152}
              fetchPriority="high"
              decoding="async"
              style={{ animationDelay: '560ms' }}
              className="hero-enter relative z-10 mx-auto block h-auto max-h-[420px] w-auto max-w-[92%] object-contain object-bottom lg:max-h-[calc(100svh-138px)]"
            />

            {/* Floating Cursor Tag Top-Right */}
            <div
              style={{ animationDelay: '780ms' }}
              className="hero-enter absolute right-1 top-[10%] z-20 hidden sm:block"
            >
              <div className="relative transition-transform duration-300 hover:-translate-y-1">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="absolute -left-4 -top-4 h-4 w-4 text-white"
                  fill="currentColor"
                >
                  <path d="M2 2l15 5-6 3-3 6L2 2z" />
                </svg>
                <span className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#0E1111] shadow-md sm:text-sm">
                  {t.tagTop}
                </span>
              </div>
            </div>

            {/* Floating Cursor Tag Bottom-Left */}
            <div
              style={{ animationDelay: '860ms' }}
              className="hero-enter absolute bottom-[14%] left-1 z-20 hidden sm:block"
            >
              <div className="relative transition-transform duration-300 hover:-translate-y-1">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="absolute -left-3 -top-4 h-4 w-4 text-[#B4F000]"
                  fill="currentColor"
                >
                  <path d="M2 2l15 5-6 3-3 6L2 2z" />
                </svg>
                <span className="inline-block rounded-full bg-[#B4F000] px-4 py-1.5 text-xs font-bold text-[#0E1111] shadow-md sm:text-sm">
                  {t.tagBottom}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
