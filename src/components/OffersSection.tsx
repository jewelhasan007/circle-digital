import React, { useState } from 'react';
import { 
  Sparkles, 
  Wifi, 
  PhoneCall, 
  Clock, 
  Copy, 
  Check, 
  ArrowRight, 
  Filter, 
  Search, 
  Info,
  Gift,
  Flame,
  Globe,
  SlidersHorizontal
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { OFFER_PACKS } from '../data/mockData';
import { OfferPack } from '../types';

interface OffersSectionProps {
  onSelectPack: (pack: OfferPack) => void;
  initialCategory?: string;
}

export const OffersSection: React.FC<OffersSectionProps> = ({
  onSelectPack,
  initialCategory = 'all'
}) => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchFilter, setSearchFilter] = useState('');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [selectedDetailPack, setSelectedDetailPack] = useState<OfferPack | null>(null);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'validity'>('featured');

  const categories = [
    { id: 'all', labelEn: 'All Offers', labelBn: 'সকল অফার' },
    { id: 'superdeal', labelEn: 'Super Deals', labelBn: 'সুপার ডিলস', badge: 'HOT' },
    { id: 'internet', labelEn: 'Internet Packs', labelBn: 'ইন্টারনেট' },
    { id: 'combo', labelEn: 'Combo Packs', labelBn: 'কম্বো অফার' },
    { id: 'voice', labelEn: 'Voice (Minutes)', labelBn: 'মিনিট প্যাক' },
    { id: 'unlimited', labelEn: 'Unlimited', labelBn: 'আনলিমিটেড' },
    { id: 'roaming', labelEn: 'Roaming', labelBn: 'রোমিং' }
  ];

  const handleCopyCode = (code: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const filteredPacks = OFFER_PACKS.filter((pack) => {
    const matchesCategory = selectedCategory === 'all' || pack.category === selectedCategory;
    const matchesSearch = 
      pack.title.en.toLowerCase().includes(searchFilter.toLowerCase()) ||
      pack.title.bn.toLowerCase().includes(searchFilter.toLowerCase()) ||
      pack.data.toLowerCase().includes(searchFilter.toLowerCase()) ||
      pack.price.toString().includes(searchFilter);
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'validity') return a.validityDays - b.validityDays;
    return (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
  });

  return (
    <section id="offers-section" className="py-10 sm:py-14 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-[#ED1C24] text-xs font-bold uppercase tracking-wider mb-2">
              <Flame className="w-3.5 h-3.5" />
              <span>{t('Trending Offers & Super Deals', 'জনপ্রিয় অফার ও সুপার ডিলস')}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
              {t('Explore Best Selling Internet & Combo Packs', 'সেরা ইন্টারনেট ও কম্বো প্যাকসমূহ')}
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              {t('Direct activation via online payment or instant USSD dialing', 'অনলাইনে সরাসরি রিচার্জ করুন অথবা ইউএসএসডি কোড ডায়াল করুন')}
            </p>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
              <input
                type="text"
                placeholder={t('Filter packs...', 'প্যাক খুঁজুন...')}
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#ED1C24] w-40 sm:w-48"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="py-2 px-3 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#ED1C24] cursor-pointer"
            >
              <option value="featured">{t('Sort: Featured', 'সর্ট: সেরা অফার')}</option>
              <option value="price-low">{t('Price: Low to High', 'দাম: কম থেকে বেশি')}</option>
              <option value="price-high">{t('Price: High to Low', 'দাম: বেশি থেকে কম')}</option>
              <option value="validity">{t('Validity: Short to Long', 'মেয়াদ অনুযায়ী')}</option>
            </select>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-tab-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#ED1C24] text-white shadow-md shadow-red-500/20'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200/80'
                }`}
              >
                <span>{t(cat.labelEn, cat.labelBn)}</span>
                {cat.badge && (
                  <span className="text-[9px] font-black uppercase px-1.5 py-0.2 bg-white text-[#ED1C24] rounded-full">
                    {cat.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Offer Cards Grid */}
        {filteredPacks.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
            <Info className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800">
              {t('No packs found matching your filter', 'আপনার খোঁজার সাথে মিল রেখে কোনো প্যাক পাওয়া যায়নি')}
            </h3>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchFilter(''); }}
              className="mt-3 text-xs font-bold text-[#ED1C24] hover:underline"
            >
              {t('Reset Filters', 'ফিল্টার রিসেট করুন')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPacks.map((pack) => (
              <div
                key={pack.id}
                id={`pack-card-${pack.id}`}
                className="group relative bg-white rounded-3xl p-6 border border-slate-200 hover:border-[#ED1C24]/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Badge */}
                {pack.badge && (
                  <div className="absolute top-4 right-4">
                    <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full text-white ${pack.badge.color || 'bg-red-600'}`}>
                      {t(pack.badge.en, pack.badge.bn)}
                    </span>
                  </div>
                )}

                <div>
                  {/* Category Pill */}
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {pack.category.toUpperCase()}
                  </span>

                  {/* Title */}
                  <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-[#ED1C24] transition-colors mt-1 mb-2 font-display">
                    {t(pack.title.en, pack.title.bn)}
                  </h3>

                  {/* Main Metric Chips */}
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-red-50 text-[#ED1C24] rounded-xl text-xs font-bold">
                      <Wifi className="w-3.5 h-3.5" />
                      <span>{pack.data}</span>
                    </div>

                    {pack.minutes !== undefined && pack.minutes > 0 && (
                      <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-xl text-xs font-bold">
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>{pack.minutes} Mins</span>
                      </div>
                    )}

                    <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{pack.validity}</span>
                    </div>
                  </div>

                  {/* Cashback banner */}
                  {pack.cashback && (
                    <div className="mb-4 flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                      <Gift className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="font-bold">
                        {t(`৳${pack.cashback} Instant Wallet Cashback`, `৳${pack.cashback} নিশ্চিত ক্যাশব্যাক`)}
                      </span>
                    </div>
                  )}

                  {/* Features List */}
                  <ul className="space-y-1.5 text-xs text-slate-600 mb-6">
                    {pack.features.slice(0, 3).map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ED1C24]"></span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Price & Actions */}
                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-baseline justify-between mb-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
                        ৳{pack.price}
                      </span>
                      {pack.originalPrice && (
                        <span className="text-xs text-slate-400 line-through">
                          ৳{pack.originalPrice}
                        </span>
                      )}
                    </div>

                    {/* USSD Dial Copy */}
                    <button
                      onClick={(e) => handleCopyCode(pack.ussdCode, e)}
                      title={t('Copy USSD code', 'ইউএসএসডি কোড কপি করুন')}
                      className="inline-flex items-center gap-1 text-[11px] font-mono font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 px-2 py-1 rounded-lg transition-colors cursor-pointer"
                    >
                      {copiedCode === pack.ussdCode ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span className="text-emerald-600">{t('Copied', 'কপি হয়েছে')}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-slate-400" />
                          <span>{pack.ussdCode}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      id={`detail-pack-btn-${pack.id}`}
                      onClick={() => setSelectedDetailPack(pack)}
                      className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all cursor-pointer"
                    >
                      {t('Details', 'বিস্তারিত')}
                    </button>
                    <button
                      id={`buy-pack-btn-${pack.id}`}
                      onClick={() => onSelectPack(pack)}
                      className="py-2.5 px-3 rounded-xl bg-[#ED1C24] hover:bg-red-700 text-white text-xs font-bold shadow-md shadow-red-600/20 active:scale-98 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>{t('Recharge', 'রিচার্জ')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pack Detail Modal */}
      {selectedDetailPack && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {selectedDetailPack.category.toUpperCase()}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 font-display">
                  {t(selectedDetailPack.title.en, selectedDetailPack.title.bn)}
                </h3>
              </div>
              <button
                onClick={() => setSelectedDetailPack(null)}
                className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              {t(selectedDetailPack.description.en, selectedDetailPack.description.bn)}
            </p>

            <div className="bg-slate-50 rounded-2xl p-4 space-y-2 mb-6 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">{t('Internet Data Volume:', 'ইন্টারনেট ভলিউম:')}</span>
                <span className="font-bold text-slate-900">{selectedDetailPack.data}</span>
              </div>
              {selectedDetailPack.minutes && (
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-500">{t('Voice Calling Minutes:', 'টকটাইম মিনিট:')}</span>
                  <span className="font-bold text-slate-900">{selectedDetailPack.minutes} Mins (Any Local Operator)</span>
                </div>
              )}
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">{t('Validity Period:', 'মেয়াদ:')}</span>
                <span className="font-bold text-slate-900">{selectedDetailPack.validity}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">{t('Activation Dial Code:', 'অ্যাক্টিভেশন কোড:')}</span>
                <span className="font-mono font-bold text-[#ED1C24]">{selectedDetailPack.ussdCode}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">{t('Price (Inclusive of all VAT/SD):', 'মূল্য (ভ্যাট/এসডি সহ):')}</span>
                <span className="font-extrabold text-base text-[#ED1C24]">৳{selectedDetailPack.price}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setSelectedDetailPack(null)}
                className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
              >
                {t('Close', 'বন্ধ করুন')}
              </button>
              <button
                onClick={() => {
                  const pack = selectedDetailPack;
                  setSelectedDetailPack(null);
                  onSelectPack(pack);
                }}
                className="flex-1 py-3 rounded-xl bg-[#ED1C24] hover:bg-red-700 text-white font-bold text-xs shadow-lg shadow-red-600/30 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>{t('Recharge ৳', 'রিচার্জ ৳')}{selectedDetailPack.price}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
