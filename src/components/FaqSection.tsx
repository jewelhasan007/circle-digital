import React, { useState } from 'react';
import { 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare, 
  Phone, 
  MapPin,
  Send
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { FAQ_ITEMS } from '../data/mockData';

interface FaqSectionProps {
  onOpenCareLocator: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenCareLocator }) => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const categories = [
    { id: 'all', labelEn: 'All Questions', labelBn: 'সব প্রশ্ন' },
    { id: 'recharge', labelEn: 'Recharge & Payment', labelBn: 'রিচার্জ ও পেমেন্ট' },
    { id: 'sim', labelEn: 'eSIM & New SIM', labelBn: 'ই-সিম ও সিম' },
    { id: 'offers', labelEn: 'Offers & Cashbacks', labelBn: 'অফার ও ক্যাশব্যাক' },
    { id: 'roaming', labelEn: 'International Roaming', labelBn: 'আন্তর্জাতিক রোমিং' },
    { id: 'app', labelEn: 'MyCirkle App', labelBn: 'মাইসার্কেল অ্যাপ' }
  ];

  const filteredFaqs = FAQ_ITEMS.filter(
    item => selectedCategory === 'all' || item.category === selectedCategory
  );

  return (
    <section id="support-section" className="py-12 sm:py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-[#ED1C24] text-xs font-bold uppercase tracking-wider mb-2">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{t('Support & Help Center', 'সহায়তা ও প্রশ্নাবলি')}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            {t('Frequently Asked Questions', 'সাধারণ জিজ্ঞাসা ও সমাধান')}
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            {t('Find answers to common questions regarding online recharge, packs, eSIM and roaming.', 'অনলাইন রিচার্জ ও সিম সম্পর্কিত সকল তথ্য জানুন।')}
          </p>
        </div>

        {/* Categories */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#ED1C24] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {t(cat.labelEn, cat.labelBn)}
            </button>
          ))}
        </div>

        {/* FAQ Accordion and Contact Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Accordion list */}
          <div className="lg:col-span-8 space-y-3">
            {filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-slate-200 overflow-hidden transition-all bg-white"
                >
                  <button
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-900 hover:text-[#ED1C24] transition-colors cursor-pointer"
                  >
                    <span>{t(faq.question.en, faq.question.bn)}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#ED1C24] shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50 animate-in fade-in duration-150">
                      {t(faq.answer.en, faq.answer.bn)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right 24/7 Helpline Card */}
          <div className="lg:col-span-4 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div>
              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-red-500/20 text-[#ED1C24]">
                24/7 ASSISTANCE
              </span>
              <h3 className="text-xl font-bold font-display mt-2">
                {t('Need More Help?', 'আরও সহায়তা প্রয়োজন?')}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {t('Our customer support team is available round the clock.', 'আমাদের কাস্টমার কেয়ার প্রতিনিধিরা আছেন সার্বক্ষণিক সেবায়।')}
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <a
                href="tel:121"
                className="p-3.5 bg-slate-800 hover:bg-slate-700 rounded-2xl flex items-center gap-3 transition-colors border border-slate-700 cursor-pointer block"
              >
                <div className="w-9 h-9 rounded-xl bg-red-500/20 text-[#ED1C24] flex items-center justify-center">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-white block">{t('Dial 121 Helpline', 'হেল্পলাইন ১২১')}</span>
                  <span className="text-[11px] text-slate-400">{t('Free call from any Cirkle/Robi SIM', 'সার্কেল/রবি থেকে ফ্রি')}</span>
                </div>
              </a>

              <button
                onClick={onOpenCareLocator}
                className="w-full text-left p-3.5 bg-slate-800 hover:bg-slate-700 rounded-2xl flex items-center gap-3 transition-colors border border-slate-700 cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-white block">{t('Visit Nearest Care Center', 'কেয়ার সেন্টারে আসুন')}</span>
                  <span className="text-[11px] text-slate-400">{t('Locate 100+ stores across Bangladesh', 'সারা দেশে ১০০+ আউটলেট')}</span>
                </div>
              </button>

              <a
                href="https://wa.me/8801819400400"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 bg-slate-800 hover:bg-slate-700 rounded-2xl flex items-center gap-3 transition-colors border border-slate-700 cursor-pointer block"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-white block">{t('WhatsApp Support', 'হোয়াটসঅ্যাপ সাপোর্ট')}</span>
                  <span className="text-[11px] text-slate-400">+880 1819 400400</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
