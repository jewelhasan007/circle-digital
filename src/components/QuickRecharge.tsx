import React, { useState } from 'react';
import { 
  Zap, 
  CreditCard, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  Smartphone,
  Gift,
  ArrowRight,
  RotateCcw,
  Mic,
  Clock
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { OFFER_PACKS } from '../data/mockData';
import { OfferPack } from '../types';

interface QuickRechargeProps {
  onInitiateRecharge: (amount: number, phoneNumber: string, pack?: OfferPack) => void;
  defaultPhone?: string;
}

export const QuickRecharge: React.FC<QuickRechargeProps> = ({
  onInitiateRecharge,
  defaultPhone = ''
}) => {
  const { t } = useLanguage();
  const [phoneNumber, setPhoneNumber] = useState(defaultPhone || '');
  const [customAmount, setCustomAmount] = useState<string>('299');
  const [rechargeType, setRechargeType] = useState<'balance' | 'pack'>('balance');
  const [selectedPackId, setSelectedPackId] = useState<string>(OFFER_PACKS[0].id);
  const [recentNumbers, setRecentNumbers] = useState<string[]>([
    '01688123456',
    '01819876543'
  ]);

  const quickAmounts = [50, 100, 198, 299, 399, 498, 549, 1099];

  // Detect operator from prefix
  const getOperatorInfo = (num: string) => {
    if (num.startsWith('016')) return { name: 'Cirkle / Airtel', color: 'text-[#ED1C24] bg-red-50 border-red-200' };
    if (num.startsWith('018')) return { name: 'Robi 4.5G', color: 'text-rose-600 bg-rose-50 border-rose-200' };
    if (num.startsWith('017') || num.startsWith('013')) return { name: 'Grameenphone', color: 'text-blue-600 bg-blue-50 border-blue-200' };
    if (num.startsWith('019') || num.startsWith('014')) return { name: 'Banglalink', color: 'text-orange-600 bg-orange-50 border-orange-200' };
    if (num.startsWith('015')) return { name: 'Teletalk', color: 'text-emerald-600 bg-emerald-50 border-emerald-200' };
    return { name: 'Any Operator', color: 'text-slate-600 bg-slate-100 border-slate-200' };
  };

  const operator = getOperatorInfo(phoneNumber);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 11);
    setPhoneNumber(val);
  };

  const handleProceed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber || phoneNumber.length < 11) {
      alert(t('Please enter a valid 11-digit mobile number', 'অনুগ্রহ করে সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন'));
      return;
    }

    if (rechargeType === 'balance') {
      const amt = parseFloat(customAmount);
      if (!amt || amt < 10) {
        alert(t('Minimum recharge amount is ৳10', 'সর্বনিম্ন রিচার্জ ১০ টাকা'));
        return;
      }
      onInitiateRecharge(amt, phoneNumber);
    } else {
      const pack = OFFER_PACKS.find(p => p.id === selectedPackId);
      if (pack) {
        onInitiateRecharge(pack.price, phoneNumber, pack);
      }
    }
  };

  return (
    <section id="recharge-section" className="py-8 sm:py-12 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden">
          {/* Subtle decoration */}
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left intro text */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-[#ED1C24] border border-red-500/30 text-xs font-bold uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5 fill-[#ED1C24]" />
                <span>{t('Instant Mobile Recharge', 'ইনস্ট্যান্ট মোবাইল রিচার্জ')}</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
                {t('Fastest Recharge with Instant Cashback', 'দ্রুততম রিচার্জ ও ক্যাশব্যাক সুবিধা')}
              </h2>

              <p className="text-slate-300 text-sm leading-relaxed">
                {t(
                  'Recharge your Cirkle or any Bangladeshi prepaid & postpaid mobile number in 5 seconds. Secure bKash, Nagad, Rocket, Upay & Card payment gateway.',
                  'সার্কেল বা যেকোনো অপারেটরে রিচার্জ করুন বিকাশ, নগদ, রকেট এবং কার্ড দিয়ে মাত্র ৫ সেকেন্ডে।'
                )}
              </p>

              <div className="pt-2 space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{t('100% Instant SMS Confirmation', 'তাৎক্ষণিক এসএমএস কনফার্মেশন')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{t('Auto Cashback up to ৳50 directly credited', 'সর্বোচ্চ ৫০ টাকা ক্যাশব্যাক অফার')}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{t('All Bangladesh MFS & Cards supported', 'বিকাশ, নগদ, রকেট ও সকল ভিসা/মাস্টারকার্ড')}</span>
                </div>
              </div>

              {/* Payment Methods Badges */}
              <div className="pt-4 flex items-center gap-3">
                <span className="text-[11px] text-slate-400 font-semibold">{t('Partners:', 'পেমেন্ট পার্টনার:')}</span>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-white/10 rounded-md text-[11px] font-bold text-pink-300">bKash</span>
                  <span className="px-2 py-1 bg-white/10 rounded-md text-[11px] font-bold text-orange-300">Nagad</span>
                  <span className="px-2 py-1 bg-white/10 rounded-md text-[11px] font-bold text-purple-300">Rocket</span>
                  <span className="px-2 py-1 bg-white/10 rounded-md text-[11px] font-bold text-blue-300">Cards</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Form Box */}
            <div className="lg:col-span-7 bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-slate-800 shadow-2xl border border-slate-100">
              {/* Type Switcher Tabs */}
              <div className="flex p-1 bg-slate-100 rounded-xl mb-6">
                <button
                  type="button"
                  id="tab-balance-recharge"
                  onClick={() => setRechargeType('balance')}
                  className={`flex-1 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    rechargeType === 'balance'
                      ? 'bg-white text-[#ED1C24] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t('Main Balance Recharge', 'মেইন ব্যালেন্স রিচার্জ')}
                </button>
                <button
                  type="button"
                  id="tab-pack-recharge"
                  onClick={() => setRechargeType('pack')}
                  className={`flex-1 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    rechargeType === 'pack'
                      ? 'bg-white text-[#ED1C24] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t('Direct Pack Activation', 'সরাসরি প্যাক রিচার্জ')}
                </button>
              </div>

              <form onSubmit={handleProceed} className="space-y-5">
                {/* Mobile Number Input */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      {t('Enter Mobile Number', 'মোবাইল নম্বর লিখুন')}
                    </label>
                    {phoneNumber.length >= 3 && (
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${operator.color}`}>
                        {operator.name}
                      </span>
                    )}
                  </div>

                  <div className="relative flex items-center">
                    <div className="absolute left-3.5 flex items-center gap-1.5 pointer-events-none">
                      <span className="text-lg">🇧🇩</span>
                      <span className="text-xs font-bold text-slate-500">+88</span>
                    </div>
                    <input
                      type="tel"
                      id="recharge-phone-input"
                      placeholder="016XXXXXXXX"
                      value={phoneNumber}
                      onChange={handlePhoneChange}
                      required
                      className="w-full pl-20 pr-12 py-3.5 bg-slate-50 border border-slate-300 rounded-xl text-base font-bold text-slate-900 tracking-wider focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ED1C24] focus:border-transparent transition-all"
                    />
                    <Smartphone className="absolute right-4 text-slate-400 w-5 h-5" />
                  </div>

                  {/* Recent numbers quick chips */}
                  {recentNumbers.length > 0 && (
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {t('Recent:', 'সম্প্রতি:')}
                      </span>
                      {recentNumbers.map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setPhoneNumber(num)}
                          className="text-[11px] bg-slate-100 hover:bg-red-50 hover:text-[#ED1C24] text-slate-700 px-2 py-0.5 rounded-md transition-colors font-mono"
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Balance Amount / Pack Selector */}
                {rechargeType === 'balance' ? (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      {t('Recharge Amount (৳ BDT)', 'রিচার্জের পরিমাণ (টাকা)')}
                    </label>

                    <div className="relative flex items-center mb-3">
                      <span className="absolute left-4 font-bold text-slate-500 text-lg">৳</span>
                      <input
                        type="number"
                        id="recharge-amount-input"
                        placeholder="e.g. 299"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        min="10"
                        max="50000"
                        required
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-lg font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ED1C24] focus:border-transparent"
                      />
                    </div>

                    {/* Quick Amount Pills */}
                    <div className="grid grid-cols-4 gap-2">
                      {quickAmounts.map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          id={`quick-amt-${amt}`}
                          onClick={() => setCustomAmount(amt.toString())}
                          className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            customAmount === amt.toString()
                              ? 'bg-[#ED1C24] text-white border-[#ED1C24] shadow-xs'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          ৳{amt}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      {t('Select Pack to Activate', 'প্যাক নির্বাচন করুন')}
                    </label>
                    <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      {OFFER_PACKS.slice(0, 5).map((p) => (
                        <div
                          key={p.id}
                          onClick={() => setSelectedPackId(p.id)}
                          className={`p-3 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                            selectedPackId === p.id
                              ? 'border-[#ED1C24] bg-red-50/50'
                              : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-xs text-slate-900">{t(p.title.en, p.title.bn)}</span>
                              {p.badge && (
                                <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.2 bg-red-600 text-white rounded">
                                  {t(p.badge.en, p.badge.bn)}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500">
                              {p.data} {p.minutes ? `+ ${p.minutes} Mins` : ''} • {p.validity}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="text-sm font-extrabold text-[#ED1C24]">৳{p.price}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Submit Action */}
                <button
                  type="submit"
                  id="recharge-submit-btn"
                  className="w-full py-4 rounded-2xl bg-[#ED1C24] hover:bg-red-700 text-white font-extrabold text-base shadow-lg shadow-red-600/30 active:scale-99 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CreditCard className="w-5 h-5" />
                  <span>{t('Proceed to Payment', 'পেমেন্টে এগিয়ে যান')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-[11px] text-center text-slate-400">
                  {t('Encrypted & Secured by PCI-DSS Compliant Payment Gateway', 'নিরাপদ ও এনক্রিপ্টেড পেমেন্ট গেটওয়ে')}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
