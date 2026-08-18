import React, { useState } from 'react';
import { 
  Compass, 
  Tv, 
  Music, 
  Ticket, 
  ShieldCheck, 
  ExternalLink, 
  Sparkles,
  ArrowRight,
  Flame,
  CheckCircle
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LIFESTYLE_SERVICES } from '../data/mockData';
import { LifestyleService } from '../types';

export const LifestyleSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [claimedService, setClaimedService] = useState<string | null>(null);

  const categories = [
    { id: 'all', labelEn: 'All Services', labelBn: 'সকল সার্ভিস' },
    { id: 'tickets', labelEn: 'Travel & Tickets', labelBn: 'টিকেট বুকিং' },
    { id: 'streaming', labelEn: 'Streaming & OTT', labelBn: 'ভিডিও ও মিউজিক' },
    { id: 'business', labelEn: 'Axentec B2B', labelBn: 'এন্টারপ্রাইজ' }
  ];

  const filtered = LIFESTYLE_SERVICES.filter(
    s => activeCategory === 'all' || s.category === activeCategory
  );

  const handleClaim = (service: LifestyleService) => {
    setClaimedService(service.id);
    setTimeout(() => setClaimedService(null), 3000);
  };

  return (
    <section id="lifestyle-section" className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-[#ED1C24] text-xs font-bold uppercase tracking-wider mb-2">
              <Compass className="w-3.5 h-3.5" />
              <span>{t('More from Cirkle Ecosystem', 'সার্কেল লাইফস্টাইল ও ডিজিটাল সেবা')}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
              {t('Digital Lifestyle, Entertainment & Business', 'বিনোদন, টিকেটিং ও প্রযুক্তি সলিউশন')}
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              {t(
                'Explore Bdtickets, OTT video streaming, carrier billing music, and Axentec enterprise solutions.',
                'বিডিটিকেটস, ওটিটি স্ট্রিমিং ও অ্যাক্সেনটেক করপোরেট সলিউশন উপভোগ করুন।'
              )}
            </p>
          </div>

          {/* Category tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#ED1C24] text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {t(cat.labelEn, cat.labelBn)}
              </button>
            ))}
          </div>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((service) => (
            <div
              key={service.id}
              className="group bg-white rounded-3xl p-6 border border-slate-200 hover:border-[#ED1C24]/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 group-hover:bg-red-50 flex items-center justify-center text-2xl transition-colors">
                    {service.logo}
                  </div>
                  {service.badge && (
                    <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-red-100 text-[#ED1C24] border border-red-200">
                      {service.badge}
                    </span>
                  )}
                </div>

                <span className="text-[11px] font-bold text-slate-400 block mb-1">
                  {service.provider}
                </span>

                <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-[#ED1C24] transition-colors mb-2 font-display">
                  {t(service.title.en, service.title.bn)}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {t(service.description.en, service.description.bn)}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">
                    {t(service.offerText.en, service.offerText.bn)}
                  </span>

                  <button
                    onClick={() => handleClaim(service)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#ED1C24] hover:text-red-700 cursor-pointer p-1"
                  >
                    {claimedService === service.id ? (
                      <>
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        <span className="text-emerald-600">{t('Activated!', 'সক্রিয় হয়েছে!')}</span>
                      </>
                    ) : (
                      <>
                        <span>{t('Explore', 'দেখুন')}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Bdtickets & Axentec Promo Banner */}
        <div className="mt-10 bg-gradient-to-r from-red-600 via-rose-600 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 rounded-full text-xs font-bold">
              <Ticket className="w-3.5 h-3.5" />
              <span>{t('Bdtickets.com Official Partnership', 'বিডিটিকেটস এক্সক্লুসিভ অফার')}</span>
            </div>
            <h3 className="text-xl sm:text-3xl font-extrabold font-display">
              {t('Book Bus, Air, Train & Launch Tickets with 10% Discount', 'বাস, বিমান ও লঞ্চ টিকেটে ১০% বিশেষ ক্যাশব্যাক')}
            </h3>
            <p className="text-xs sm:text-sm text-red-100">
              {t(
                'Use coupon CIRKLE10 during checkout on bdtickets.com to claim instant discount on travel bookings.',
                'বিডিটিকেটসে বুকিং করার সময় CIRKLE10 কোডটি ব্যবহার করুন।'
              )}
            </p>
          </div>
          <a
            href="https://bdtickets.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-100 text-[#ED1C24] font-extrabold text-xs sm:text-sm shadow-lg whitespace-nowrap transition-transform hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            <span>{t('Visit Bdtickets.com', 'বিডিটিকেটসে যান')}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
