import React, { useState } from 'react';
import { 
  Sliders, 
  Sparkles, 
  Wifi, 
  PhoneCall, 
  MessageSquare, 
  Calendar, 
  ArrowRight,
  Gift,
  Zap,
  CheckCircle2,
  Share2
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { OfferPack } from '../types';

interface PackWizardProps {
  onBuyCustomPack: (pack: OfferPack) => void;
}

export const PackWizard: React.FC<PackWizardProps> = ({ onBuyCustomPack }) => {
  const { t } = useLanguage();

  // Slider state steps
  const dataOptions = [
    { label: '0 GB', value: 0, cost: 0 },
    { label: '2 GB', value: 2, cost: 38 },
    { label: '5 GB', value: 5, cost: 68 },
    { label: '10 GB', value: 10, cost: 120 },
    { label: '20 GB', value: 20, cost: 210 },
    { label: '35 GB', value: 35, cost: 320 },
    { label: '60 GB', value: 60, cost: 480 },
    { label: '100 GB', value: 100, cost: 680 }
  ];

  const minuteOptions = [
    { label: '0 Mins', value: 0, cost: 0 },
    { label: '50 Mins', value: 50, cost: 35 },
    { label: '150 Mins', value: 150, cost: 95 },
    { label: '300 Mins', value: 300, cost: 185 },
    { label: '500 Mins', value: 500, cost: 295 },
    { label: '1000 Mins', value: 1000, cost: 550 }
  ];

  const smsOptions = [
    { label: '0 SMS', value: 0, cost: 0 },
    { label: '50 SMS', value: 50, cost: 5 },
    { label: '100 SMS', value: 100, cost: 10 },
    { label: '300 SMS', value: 300, cost: 25 }
  ];

  const validityOptions = [
    { label: '3 Days', days: 3, multiplier: 0.75 },
    { label: '7 Days', days: 7, multiplier: 0.9 },
    { label: '15 Days', days: 15, multiplier: 1.0 },
    { label: '30 Days', days: 30, multiplier: 1.15 }
  ];

  const [dataIndex, setDataIndex] = useState(3); // 10 GB
  const [minuteIndex, setMinuteIndex] = useState(2); // 150 Mins
  const [smsIndex, setSmsIndex] = useState(1); // 50 SMS
  const [validityIndex, setValidityIndex] = useState(3); // 30 Days

  const selectedData = dataOptions[dataIndex];
  const selectedMinutes = minuteOptions[minuteIndex];
  const selectedSms = smsOptions[smsIndex];
  const selectedValidity = validityOptions[validityIndex];

  // Calculate customized price
  const baseCost = selectedData.cost + selectedMinutes.cost + selectedSms.cost;
  const rawPrice = Math.round(baseCost * selectedValidity.multiplier);
  // Ensure minimum price
  const finalPrice = Math.max(rawPrice, 49);
  const originalEstimate = Math.round(finalPrice * 1.25);
  const savings = originalEstimate - finalPrice;

  const handleBuy = () => {
    const customPack: OfferPack = {
      id: `custom-pack-${Date.now()}`,
      title: {
        en: `Custom ${selectedData.label} + ${selectedMinutes.label}`,
        bn: `কাস্টম ${selectedData.label} + ${selectedMinutes.label}`
      },
      category: 'combo',
      data: selectedData.label,
      dataGb: selectedData.value,
      minutes: selectedMinutes.value,
      sms: selectedSms.value,
      validity: `${selectedValidity.days} Days`,
      validityDays: selectedValidity.days,
      price: finalPrice,
      originalPrice: originalEstimate,
      badge: { en: 'CUSTOM MADE', bn: 'কাস্টম প্যাক', color: 'bg-indigo-600' },
      ussdCode: `*123*${finalPrice}#`,
      description: {
        en: `Personalized bundle with ${selectedData.label} internet and ${selectedMinutes.label} for ${selectedValidity.days} days.`,
        bn: `${selectedValidity.days} দিনের জন্য ${selectedData.label} ডাটা ও ${selectedMinutes.label} টকটাইম।`
      },
      features: [
        `${selectedData.label} 4G Internet`,
        `${selectedMinutes.label} Talk-time (Any Local Net)`,
        `${selectedSms.label} Free SMS`,
        `Validity: ${selectedValidity.days} Days`,
        'Instant Auto-activation'
      ]
    };

    onBuyCustomPack(customPack);
  };

  return (
    <section id="packwizard-section" className="py-12 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-[#ED1C24] text-xs font-bold uppercase tracking-wider mb-2">
            <Sliders className="w-3.5 h-3.5" />
            <span>{t('Custom Pack Wizard', 'প্যাক উইজার্ড')}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            {t('Build Your Own Pack Exactly As You Want', 'আপনার পছন্দমতো প্যাক বানিয়ে নিন')}
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            {t(
              'Select data, talk-time, and validity to get the best customized price with zero wasted balance.',
              'প্রয়োজন অনুযায়ী ডাটা, মিনিট ও মেয়াদ বাছাই করুন আর সাশ্রয় করুন সর্বোচ্চ।'
            )}
          </p>
        </div>

        {/* Builder Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Box */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 space-y-7">
            {/* Validity Pills */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#ED1C24]" />
                  {t('1. Choose Validity', '১. মেয়াদ নির্ধারণ করুন')}
                </label>
                <span className="text-xs font-bold text-[#ED1C24] bg-red-50 px-2 py-0.5 rounded">
                  {selectedValidity.label}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {validityOptions.map((opt, idx) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setValidityIndex(idx)}
                    className={`py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      validityIndex === idx
                        ? 'bg-[#ED1C24] text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Data Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <Wifi className="w-4 h-4 text-[#ED1C24]" />
                  {t('2. Select Internet Volume', '২. ইন্টারনেট ডাটা নির্ধারণ করুন')}
                </label>
                <span className="text-sm font-extrabold text-slate-900 bg-slate-100 px-3 py-1 rounded-lg">
                  {selectedData.label}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max={dataOptions.length - 1}
                value={dataIndex}
                onChange={(e) => setDataIndex(parseInt(e.target.value))}
                className="w-full accent-[#ED1C24] cursor-pointer h-2 bg-slate-200 rounded-lg appearance-none"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1">
                <span>0 GB</span>
                <span>20 GB</span>
                <span>60 GB</span>
                <span>100 GB</span>
              </div>
            </div>

            {/* Minutes Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <PhoneCall className="w-4 h-4 text-[#ED1C24]" />
                  {t('3. Select Voice Minutes', '৩. টকটাইম মিনিট নির্ধারণ করুন')}
                </label>
                <span className="text-sm font-extrabold text-slate-900 bg-slate-100 px-3 py-1 rounded-lg">
                  {selectedMinutes.label}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max={minuteOptions.length - 1}
                value={minuteIndex}
                onChange={(e) => setMinuteIndex(parseInt(e.target.value))}
                className="w-full accent-[#ED1C24] cursor-pointer h-2 bg-slate-200 rounded-lg appearance-none"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1">
                <span>0 Mins</span>
                <span>150 Mins</span>
                <span>500 Mins</span>
                <span>1000 Mins</span>
              </div>
            </div>

            {/* SMS Selection */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-[#ED1C24]" />
                  {t('4. Select Free SMS (Optional)', '৪. ফ্রি এসএমএস নির্বাচন করুন')}
                </label>
                <span className="text-xs font-bold text-slate-700">
                  {selectedSms.label}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {smsOptions.map((opt, idx) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setSmsIndex(idx)}
                    className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      smsIndex === idx
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Summary & Buy Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 space-y-6 sticky top-24">
            <div className="flex items-center justify-between border-b border-slate-700 pb-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                {t('Pack Summary', 'প্যাক সারাংশ')}
              </span>
              <span className="text-xs font-extrabold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                {t(`Save ৳${savings}`, `সাশ্রয় ৳${savings}`)}
              </span>
            </div>

            {/* Inclusions */}
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b border-slate-800">
                <span className="text-sm text-slate-300 flex items-center gap-2">
                  <Wifi className="w-4 h-4 text-[#ED1C24]" />
                  {t('Data Volume:', 'ডাটা পরিমাণ:')}
                </span>
                <span className="text-base font-extrabold text-white">{selectedData.label}</span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-slate-800">
                <span className="text-sm text-slate-300 flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-[#ED1C24]" />
                  {t('Voice Calling:', 'টকটাইম:')}
                </span>
                <span className="text-base font-extrabold text-white">{selectedMinutes.label}</span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-slate-800">
                <span className="text-sm text-slate-300 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#ED1C24]" />
                  {t('SMS Bundle:', 'এসএমএস:')}
                </span>
                <span className="text-base font-extrabold text-white">{selectedSms.label}</span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-slate-800">
                <span className="text-sm text-slate-300 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#ED1C24]" />
                  {t('Validity Duration:', 'মেয়াদ:')}
                </span>
                <span className="text-base font-extrabold text-rose-400">{selectedValidity.label}</span>
              </div>
            </div>

            {/* Pricing Section */}
            <div className="pt-2">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-xs text-slate-400">{t('Total Payable Amount', 'মোট প্রদেয় মূল্য')}</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold text-white">৳{finalPrice}</span>
                    <span className="text-sm text-slate-400 line-through">৳{originalEstimate}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-emerald-400 font-bold block">
                    {t('Free 4G SIM Roaming', 'ফ্রি ৪জি রোমিং সাপোর্ট')}
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">
                    {t('USSD: ', 'ইউএসএসডি: ')}*123*{finalPrice}#
                  </span>
                </div>
              </div>
            </div>

            {/* Action button */}
            <button
              id="buy-custom-pack-btn"
              onClick={handleBuy}
              className="w-full py-4 rounded-2xl bg-[#ED1C24] hover:bg-red-700 text-white font-extrabold text-base shadow-xl shadow-red-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <Zap className="w-5 h-5 fill-white" />
              <span>{t('Activate Custom Pack Now', 'কাস্টম প্যাক চালু করুন')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t('Auto-renew can be managed anytime from MyCirkle app', 'অটোরিনিউ যেকোনো সময় বন্ধ করা যাবে')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
