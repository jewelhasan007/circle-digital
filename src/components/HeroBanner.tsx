import React, { useState, useEffect } from 'react';
import { 
  CreditCard, 
  Sparkles, 
  Smartphone, 
  MessageSquare, 
  ChevronRight, 
  ChevronLeft, 
  ArrowRight,
  ShieldCheck,
  Flame,
  CheckCircle2
} from 'lucide-react';
import { HERO_SLIDES } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';

interface HeroBannerProps {
  onQuickAction: (tabId: string) => void;
  onSelectSlideOffer: (slideId: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onQuickAction,
  onSelectSlideOffer
}) => {
  const { language, t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  const quickActions = [
    {
      id: 'recharge',
      titleEn: 'Recharge',
      titleBn: 'রিচার্জ',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" className="text-[#ED1C24]">
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16.5 14h.01M3 5v14c0 1.1046.8954 2 2 2h14c1.1046 0 2-.8954 2-2V9c0-1.1046-.8954-2-2-2H5c-1.1046 0-2-.8954-2-2m0 0c0-1.1046.8954-2 2-2h12m0 11a.5.5 0 1 1-1.0001-.0001A.5.5 0 0 1 17 14"/>
        </svg>
      ),
      descEn: 'Instant recharge & bill pay',
      descBn: 'ইনস্ট্যান্ট মোবাইল রিচার্জ'
    },
    {
      id: 'offers',
      titleEn: 'Super deals',
      titleBn: 'সুপার ডিলস',
      badge: 'SPECIAL',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" className="text-[#ED1C24]">
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 9h.01M15 15h.01M16 8l-8 8M7.3338 3.8187a3.832 3.832 0 0 0 2.1807-.9033c1.4322-1.2205 3.5388-1.2205 4.971 0a3.832 3.832 0 0 0 2.1807.9033c1.8759.1497 3.3654 1.6392 3.5151 3.515a3.832 3.832 0 0 0 .9033 2.1808c1.2205 1.4322 1.2205 3.5388 0 4.971a3.832 3.832 0 0 0-.9033 2.1807c-.1497 1.8759-1.6392 3.3654-3.5151 3.5151a3.832 3.832 0 0 0-2.1807.9033c-1.4322 1.2205-3.5388 1.2205-4.971 0a3.832 3.832 0 0 0-2.1807-.9033c-1.8759-.1497-3.3654-1.6392-3.5151-3.5151a3.832 3.832 0 0 0-.9033-2.1807c-1.2205-1.4322-1.2205-3.5388 0-4.971a3.832 3.832 0 0 0 .9033-2.1807c.1497-1.8759 1.6392-3.3654 3.515-3.5151M9.5 9a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0m6 6a.5.5 0 1 1-1.0001-.0001A.5.5 0 0 1 15.5 15"/>
        </svg>
      ),
      descEn: 'Exclusive web discounts',
      descBn: 'এক্সক্লুসিভ অফার ও সেভিং'
    },
    {
      id: 'sim',
      titleEn: 'Buy SIM',
      titleBn: 'সিম কিনুন',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" className="text-[#ED1C24]">
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6.8c0-1.6802 0-2.5202.327-3.162a3 3 0 0 1 1.311-1.311C6.2798 2 7.1198 2 8.8 2h3.2118c.7337 0 1.1006 0 1.4459.0829.3061.0735.5987.1947.8672.3592.3027.1855.5621.445 1.081.9638l3.1882 3.1882c.5189.5189.7783.7783.9638 1.081.1645.2685.2857.5611.3592.8672C20 8.8876 20 9.2545 20 9.9883V17.2c0 1.6802 0 2.5202-.327 3.162a3 3 0 0 1-1.311 1.311C17.7202 22 16.8802 22 15.2 22H8.8c-1.6802 0-2.5202 0-3.162-.327a3 3 0 0 1-1.311-1.311C4 19.7202 4 18.8802 4 17.2z"/>
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 13.8c0-.28 0-.42.0545-.527a.5.5 0 0 1 .2185-.2185C8.38 13 8.52 13 8.8 13h6.4c.28 0 .42 0 .527.0545a.5.5 0 0 1 .2185.2185C16 13.38 16 13.52 16 13.8v3.4c0 .28 0 .42-.0545.527a.5.5 0 0 1-.2185.2185C15.62 18 15.48 18 15.2 18H8.8c-.28 0-.42 0-.527-.0545a.5.5 0 0 1-.2185-.2185C8 17.62 8 17.48 8 17.2z"/>
        </svg>
      ),
      descEn: 'eSIM & doorstep delivery',
      descBn: 'ই-সিম ও হোম ডেলিভারি'
    },
    {
      id: 'support',
      titleEn: 'Contact Us',
      titleBn: 'যোগাযোগ',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" className="text-[#ED1C24]">
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7.8c0-1.6802 0-2.5202.327-3.162a3 3 0 0 1 1.311-1.311C5.2798 3 6.1198 3 7.8 3h8.4c1.6802 0 2.5202 0 3.162.327a3 3 0 0 1 1.311 1.311C21 5.2798 21 6.1198 21 7.8v5.4c0 1.6802 0 2.5202-.327 3.162a3 3 0 0 1-1.311 1.311C18.7202 18 17.8802 18 16.2 18h-2.5163c-.624 0-.936 0-1.2345.0613a3 3 0 0 0-.7617.2672c-.2713.1386-.515.3335-1.0023.7233l-2.3854 1.9084c-.4161.3329-.6242.4993-.7993.4995a.5.5 0 0 1-.3913-.1881C7 21.1348 7 20.8684 7 20.3355V18c-.93 0-1.395 0-1.7765-.1022a3 3 0 0 1-2.1213-2.1213C3 15.395 3 14.93 3 14z"/>
        </svg>
      ),
      descEn: '24/7 care & live helpline',
      descBn: '২৪/৭ কাস্টমার সাপোর্ট'
    }
  ];

  return (
    <div className="relative pt-3 pb-8 sm:pb-12 overflow-hidden bg-gradient-to-b from-slate-100/60 to-[#F8F9FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Main Hero Slider */}
        <div className={`relative rounded-3xl overflow-hidden bg-gradient-to-br ${slide.bgGradient} text-white shadow-2xl border border-slate-700/50 min-h-[360px] sm:min-h-[420px] flex flex-col justify-between p-6 sm:p-10 transition-all duration-700`}>
          {/* Subtle background glow & texture */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-black/60 pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-wider text-rose-300">
                <Flame className="w-3.5 h-3.5 text-[#ED1C24]" />
                <span>{t(slide.badge.en, slide.badge.bn)}</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black font-display tracking-tight text-white leading-tight">
                {t(slide.title.en, slide.title.bn)}
              </h1>

              <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
                {t(slide.subtitle.en, slide.subtitle.bn)}
              </p>

              {/* Price & USSD Badge */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white">
                    ৳{slide.price}
                  </span>
                  {slide.originalPrice && (
                    <span className="text-slate-400 text-base line-through">
                      ৳{slide.originalPrice}
                    </span>
                  )}
                  <span className="text-xs text-rose-300 font-semibold px-2 py-0.5 bg-rose-500/20 rounded-md">
                    {t(slide.validity.en, slide.validity.bn)}
                  </span>
                </div>

                <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-xs font-mono">
                  <span className="text-slate-400">{t('Direct Dial:', 'ডায়াল করুন:')}</span>
                  <span className="text-amber-400 font-bold tracking-wider">{slide.code}</span>
                </div>
              </div>

              {/* CTA Action */}
              <div className="pt-2 flex items-center gap-3">
                <button
                  id={`hero-cta-${slide.id}`}
                  onClick={() => onSelectSlideOffer(slide.id)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#ED1C24] hover:bg-red-600 text-white font-bold text-sm shadow-xl shadow-red-600/30 hover:scale-102 active:scale-98 transition-all cursor-pointer"
                >
                  <span>{t(slide.ctaText.en, slide.ctaText.bn)}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Card / Graphic visual */}
            <div className="hidden lg:flex lg:col-span-4 justify-center items-center">
              <div className="relative w-64 h-64 rounded-2xl overflow-hidden border border-white/20 shadow-2xl group transform rotate-2 hover:rotate-0 transition-transform">
                <img
                  src={slide.image}
                  alt="Cirkle Offer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
                  <span className="text-xs text-white/80 font-medium">Cirkle 5G Ultra Speed</span>
                  <span className="text-sm font-bold text-white">Non-stop 4G/5G Connectivity</span>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel dots and arrows */}
          <div className="relative z-10 flex items-center justify-between pt-6 border-t border-white/10 mt-6">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    currentSlide === idx ? 'w-8 bg-[#ED1C24]' : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 4 Prominent Quick Action Cards (Direct Clone of original cirkle.digital layout) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 mt-6">
          {quickActions.map((action) => (
            <button
              key={action.id}
              id={`quick-action-${action.id}`}
              onClick={() => onQuickAction(action.id)}
              className="group relative flex flex-col items-center justify-center p-4 sm:p-6 bg-white hover:bg-white rounded-2xl sm:rounded-3xl border-2 border-transparent hover:border-[#ED1C24] shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer text-center"
            >
              {action.badge && (
                <span className="absolute top-2.5 right-2.5 text-[9px] font-extrabold uppercase bg-red-100 text-[#ED1C24] px-2 py-0.5 rounded-full">
                  {action.badge}
                </span>
              )}

              <div className="w-14 h-14 rounded-2xl bg-red-50 group-hover:bg-red-100/80 flex items-center justify-center transition-all group-hover:scale-110 mb-3">
                {action.icon}
              </div>

              <h2 className="text-sm sm:text-base font-bold text-slate-800 group-hover:text-[#ED1C24] transition-colors leading-tight">
                {t(action.titleEn, action.titleBn)}
              </h2>

              <p className="text-[11px] text-slate-500 mt-1 font-medium hidden sm:block">
                {t(action.descEn, action.descBn)}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
