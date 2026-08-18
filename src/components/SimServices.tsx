import React, { useState } from 'react';
import { 
  Smartphone, 
  QrCode, 
  Plane, 
  Truck, 
  CheckCircle2, 
  Sparkles, 
  Search, 
  ArrowRight,
  ShieldCheck,
  Send,
  HelpCircle
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SIM_PLANS } from '../data/mockData';
import { SimPlan } from '../types';

interface SimServicesProps {
  onOrderSim: (plan: SimPlan, details: any) => void;
}

export const SimServices: React.FC<SimServicesProps> = ({ onOrderSim }) => {
  const { t } = useLanguage();
  const [activeSubTab, setActiveSubTab] = useState<'new-sim' | 'esim' | 'roaming'>('esim');

  // New SIM form state
  const [simType, setSimType] = useState<'prepaid' | 'postpaid'>('prepaid');
  const [numberSearch, setNumberSearch] = useState('');
  const [selectedNumber, setSelectedNumber] = useState('01688-990712');
  const [deliveryName, setDeliveryName] = useState('');
  const [deliveryPhone, setDeliveryPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');

  // Sample VIP numbers
  const sampleNumbers = [
    '01688-990712',
    '01688-774411',
    '01688-552200',
    '01819-338877',
    '01819-556677',
    '01688-123499'
  ].filter(num => !numberSearch || num.includes(numberSearch));

  // eSIM state
  const [esimPhone, setEsimPhone] = useState('');
  const [esimNid, setEsimNid] = useState('');
  const [esimEmail, setEsimEmail] = useState('');
  const [esimDevice, setEsimDevice] = useState('iPhone 15 / 16 Series');
  const [esimSuccess, setEsimSuccess] = useState(false);

  // Roaming state
  const [selectedCountry, setSelectedCountry] = useState('Saudi Arabia');
  const [roamingPhone, setRoamingPhone] = useState('');
  const [roamingPack, setRoamingPack] = useState('7-Day Unlimited Data (৳1499)');

  const handleOrderNewSim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deliveryName || !deliveryPhone || !deliveryAddress) {
      alert(t('Please complete all delivery fields', 'অনুগ্রহ করে ডেলিভারির সকল তথ্য পূরণ করুন'));
      return;
    }
    const plan = SIM_PLANS.find(p => p.type === simType) || SIM_PLANS[0];
    onOrderSim(plan, {
      simType,
      selectedNumber,
      deliveryName,
      deliveryPhone,
      deliveryAddress
    });
  };

  const handleEsimSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!esimPhone || !esimNid || !esimEmail) {
      alert(t('Please fill in phone, NID and email', 'অনুগ্রহ করে নম্বর, এনআইডি ও ইমেইল লিখুন'));
      return;
    }
    setEsimSuccess(true);
  };

  return (
    <section id="sim-section" className="py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-[#ED1C24] text-xs font-bold uppercase tracking-wider mb-2">
            <Smartphone className="w-3.5 h-3.5" />
            <span>{t('Digital SIM Services', 'ডিজিটাল সিম সেবা')}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            {t('Upgrade to Next-Gen 4G/5G Connectivity', 'সিম ও ই-সিম সেবা')}
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            {t('Switch to eSIM in 2 minutes, order VIP SIM with free doorstep delivery, or activate worldwide roaming.', 'ঘরে বসেই পান ফ্রি ডেলিভারি, তাৎক্ষণিক ই-সিম এবং রোমিং প্যাকেজ।')}
          </p>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1.5 bg-slate-100 rounded-2xl border border-slate-200/80 max-w-md w-full">
            <button
              onClick={() => setActiveSubTab('esim')}
              className={`flex-1 py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeSubTab === 'esim'
                  ? 'bg-[#ED1C24] text-white shadow-md shadow-red-500/20'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              <QrCode className="w-4 h-4" />
              <span>{t('Cirkle eSIM', 'সার্কেল ই-সিম')}</span>
            </button>
            <button
              onClick={() => setActiveSubTab('new-sim')}
              className={`flex-1 py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeSubTab === 'new-sim'
                  ? 'bg-[#ED1C24] text-white shadow-md shadow-red-500/20'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              <Truck className="w-4 h-4" />
              <span>{t('Buy New SIM', 'নতুন সিম')}</span>
            </button>
            <button
              onClick={() => setActiveSubTab('roaming')}
              className={`flex-1 py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeSubTab === 'roaming'
                  ? 'bg-[#ED1C24] text-white shadow-md shadow-red-500/20'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              <Plane className="w-4 h-4" />
              <span>{t('Global Roaming', 'গ্লোবাল রোমিং')}</span>
            </button>
          </div>
        </div>

        {/* 1. eSIM Tab */}
        {activeSubTab === 'esim' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Graphic & Steps */}
            <div className="lg:col-span-6 space-y-6">
              <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
                <div className="relative z-10 space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-400">
                    <QrCode className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold font-display">
                    {t('Say Goodbye to Plastic SIMs', 'ডিজিটাল ই-সিমের সাথে স্মার্ট সমাধান')}
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {t(
                      'Activate Cirkle eSIM directly on your phone in just 2 minutes. Keep your existing phone number or choose a brand new digital connection with 10 GB free welcome data.',
                      'কোনো প্লাস্টিক কার্ড ছাড়াই মাত্র ২ মিনিটে কিউআর কোড স্ক্যান করে উপভোগ করুন ই-সিম সেবা।'
                    )}
                  </p>

                  <div className="pt-2 grid grid-cols-2 gap-3 text-xs">
                    <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                      <span className="text-blue-400 font-bold block mb-1">⚡ {t('Instant QR Delivery', 'তাৎক্ষণিক কিউআর')}</span>
                      <span className="text-slate-300 text-[11px]">{t('Received directly via Email/SMS', 'ইমেইলে পেয়ে যাবেন কোড')}</span>
                    </div>
                    <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                      <span className="text-emerald-400 font-bold block mb-1">🎁 {t('10GB Free Bonus', '১০ জিবি ফ্রি বোনাস')}</span>
                      <span className="text-slate-300 text-[11px]">{t('With every new eSIM activation', 'প্রতিটি ই-সিম সংযোগে')}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Steps checklist */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {t('How Online eSIM Activation Works:', 'ই-সিম অ্যাক্টিভেশনের সহজ ৩ ধাপ:')}
                </h4>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-red-100 text-[#ED1C24] flex items-center justify-center text-xs font-bold shrink-0">1</div>
                  <p className="text-xs text-slate-700">
                    <strong>{t('Enter Details:', 'তথ্য দিন:')}</strong> {t('Provide your mobile number and NID last 4 digits for verification.', 'মোবাইল নম্বর ও জাতীয় পরিচয়পত্রের শেষ ৪ ডিজিট দিন।')}
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-red-100 text-[#ED1C24] flex items-center justify-center text-xs font-bold shrink-0">2</div>
                  <p className="text-xs text-slate-700">
                    <strong>{t('Receive QR Code:', 'কিউআর কোড নিন:')}</strong> {t('Your unique encrypted eSIM QR code profile is delivered to your email.', 'আপনার ইমেইলে কিউআর কোড পাঠানো হবে।')}
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-red-100 text-[#ED1C24] flex items-center justify-center text-xs font-bold shrink-0">3</div>
                  <p className="text-xs text-slate-700">
                    <strong>{t('Scan & Connect:', 'স্ক্যান করে যুক্ত হোন:')}</strong> {t('Go to Phone Settings -> Cellular/Mobile Data -> Add eSIM and scan QR code.', 'ফোনের সেটিংস থেকে স্ক্যান করলেই সংযোগ চালু!')}
                  </p>
                </div>
              </div>
            </div>

            {/* Right eSIM Form */}
            <div className="lg:col-span-6 bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md">
              {esimSuccess ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {t('eSIM Request Submitted Successfully!', 'ই-সিম আবেদন সফল হয়েছে!')}
                  </h3>
                  <p className="text-xs text-slate-600 max-w-sm mx-auto">
                    {t(
                      `We have generated your eSIM QR profile. A verification OTP and QR code has been dispatched to ${esimEmail}.`,
                      `আপনার ই-সিম কিউআর কোড প্রস্তুত করা হয়েছে এবং ${esimEmail} ঠিকানায় পাঠানো হয়েছে।`
                    )}
                  </p>
                  <div className="p-4 bg-white rounded-2xl border border-slate-200 inline-block shadow-inner">
                    <QrCode className="w-32 h-32 text-slate-900 mx-auto" />
                    <span className="text-[10px] text-slate-400 mt-2 block font-mono">CIRKLE-ESIM-2025-QR</span>
                  </div>
                  <div>
                    <button
                      onClick={() => setEsimSuccess(false)}
                      className="px-6 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 cursor-pointer"
                    >
                      {t('Convert Another SIM', 'আরেকটি সিম কনভার্ট করুন')}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleEsimSubmit} className="space-y-4">
                  <h3 className="text-base font-extrabold text-slate-900 mb-1">
                    {t('Apply for eSIM Conversion / New eSIM', 'ই-সিম আবেদন ফরম')}
                  </h3>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      {t('Mobile Number to Convert', 'মোবাইল নম্বর')}
                    </label>
                    <input
                      type="tel"
                      placeholder="016XXXXXXXX / 018XXXXXXXX"
                      value={esimPhone}
                      onChange={(e) => setEsimPhone(e.target.value)}
                      required
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#ED1C24]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      {t('NID Number (Registered)', 'জাতীয় পরিচয়পত্র নম্বর')}
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 199XXXXXXXXXX"
                      value={esimNid}
                      onChange={(e) => setEsimNid(e.target.value)}
                      required
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#ED1C24]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      {t('Email Address (For QR Delivery)', 'ইমেইল অ্যাড্রেস')}
                    </label>
                    <input
                      type="email"
                      placeholder="youremail@example.com"
                      value={esimEmail}
                      onChange={(e) => setEsimEmail(e.target.value)}
                      required
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#ED1C24]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      {t('Compatible Device Model', 'ডিভাইসের মডেল')}
                    </label>
                    <select
                      value={esimDevice}
                      onChange={(e) => setEsimDevice(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#ED1C24]"
                    >
                      <option value="iPhone 15 / 16 Series">Apple iPhone 11 / 12 / 13 / 14 / 15 / 16</option>
                      <option value="Samsung Galaxy S23 / S24 / Fold / Flip">Samsung Galaxy S21 / S22 / S23 / S24 / Fold</option>
                      <option value="Google Pixel 7 / 8 / 9">Google Pixel 6 / 7 / 8 / 9</option>
                      <option value="Other eSIM Device">Other eSIM Compatible Smartphone</option>
                    </select>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      id="submit-esim-btn"
                      className="w-full py-3.5 rounded-xl bg-[#ED1C24] hover:bg-red-700 text-white font-extrabold text-sm shadow-lg shadow-red-600/20 active:scale-99 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <QrCode className="w-4 h-4" />
                      <span>{t('Generate Instant eSIM QR Profile (৳250)', 'ই-সিম প্রোফাইল তৈরি করুন (৳২৫০)')}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

        {/* 2. New Physical SIM Tab */}
        {activeSubTab === 'new-sim' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              {/* Prepaid vs Postpaid */}
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-4">
                <h3 className="text-base font-extrabold text-slate-900">
                  {t('Select SIM Type', 'সিমের ধরন নির্বাচন করুন')}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSimType('prepaid')}
                    className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      simType === 'prepaid'
                        ? 'border-[#ED1C24] bg-red-50/50'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <span className="text-xs font-bold text-slate-400 block mb-1">PREPAID</span>
                    <span className="text-base font-black text-slate-900 block font-display">৳200</span>
                    <span className="text-[11px] text-emerald-600 font-semibold">{t('5GB Free Data', '৫ জিবি ফ্রি ডাটা')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSimType('postpaid')}
                    className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      simType === 'postpaid'
                        ? 'border-[#ED1C24] bg-red-50/50'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <span className="text-xs font-bold text-slate-400 block mb-1">POSTPAID</span>
                    <span className="text-base font-black text-slate-900 block font-display">৳350</span>
                    <span className="text-[11px] text-blue-600 font-semibold">{t('৳1500 Credit Limit', '১৫০০ টাকা ক্রেডিট')}</span>
                  </button>
                </div>

                {/* VIP Number Chooser */}
                <div className="pt-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                    {t('Choose Your Preferred Number', 'পছন্দের নম্বর বাছাই করুন')}
                  </label>
                  <div className="relative mb-2">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder={t('Search digits e.g. 777, 888...', 'ডিজিট খুঁজুন যেমন ৭৭৭, ৮৮৮...')}
                      value={numberSearch}
                      onChange={(e) => setNumberSearch(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#ED1C24]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                    {sampleNumbers.map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setSelectedNumber(num)}
                        className={`p-2.5 rounded-xl text-xs font-bold font-mono border text-center transition-all cursor-pointer ${
                          selectedNumber === num
                            ? 'bg-[#ED1C24] text-white border-[#ED1C24]'
                            : 'bg-white text-slate-800 border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Delivery Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {t('Free Doorstep Delivery Details', 'ফ্রি হোম ডেলিভারি তথ্য')}
                  </h3>
                  <p className="text-xs text-slate-500">{t('Delivered within 24 hours anywhere in Bangladesh', '২৪ ঘণ্টার মধ্যে সারা বাংলাদেশে ফ্রি ডেলিভারি')}</p>
                </div>
                <div className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-lg border border-emerald-200">
                  {t('FREE DELIVERY', 'ফ্রি ডেলিভারি')}
                </div>
              </div>

              <form onSubmit={handleOrderNewSim} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    {t('Full Name (as per NID)', 'পূর্ণ নাম (জাতীয় পরিচয়পত্র অনুযায়ী)')}
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Jewel Hasan"
                    value={deliveryName}
                    onChange={(e) => setDeliveryName(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ED1C24]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    {t('Contact Phone Number', 'যোগাযোগের মোবাইল নম্বর')}
                  </label>
                  <input
                    type="tel"
                    placeholder="01XXXXXXXXX"
                    value={deliveryPhone}
                    onChange={(e) => setDeliveryPhone(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ED1C24]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    {t('Delivery Street Address & District', 'ডেলিভারি ঠিকানা ও জেলা')}
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. House 12, Road 4, Sector 3, Uttara, Dhaka"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    required
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ED1C24]"
                  />
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xl text-xs space-y-1 text-slate-600">
                  <div className="flex justify-between">
                    <span>{t('Selected Number:', 'নির্বাচিত নম্বর:')}</span>
                    <strong className="text-slate-900 font-mono">{selectedNumber}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>{t('SIM Price:', 'সিমের মূল্য:')}</span>
                    <strong className="text-[#ED1C24]">৳{simType === 'prepaid' ? '200' : '350'}</strong>
                  </div>
                  <div className="flex justify-between text-emerald-600">
                    <span>{t('Delivery Fee:', 'ডেলিভারি চার্জ:')}</span>
                    <strong>{t('FREE (৳0)', 'ফ্রি (৳০)')}</strong>
                  </div>
                </div>

                <button
                  type="submit"
                  id="confirm-sim-order-btn"
                  className="w-full py-4 rounded-xl bg-[#ED1C24] hover:bg-red-700 text-white font-extrabold text-sm shadow-lg shadow-red-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Truck className="w-5 h-5" />
                  <span>{t('Confirm Order with Cash on Delivery / Online Pay', 'অর্ডার নিশ্চিত করুন')}</span>
                </button>
              </form>
            </div>
          </div>
        )}

        {/* 3. Global Roaming Tab */}
        {activeSubTab === 'roaming' && (
          <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 text-white border border-slate-800">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold uppercase">
                  <Plane className="w-3.5 h-3.5" />
                  <span>{t('International Roaming in 150+ Countries', '১৫০+ দেশে আন্তর্জাতিক রোমিং')}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-display">
                  {t('Stay Connected Globally on Your Same Number', 'একই নম্বরে বিদেশ ভ্রমণ করুন সহজে')}
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {t(
                    'No need to buy airport foreign SIM cards or change your WhatsApp number. Keep receiving bank OTPs, SMS, and make crystal clear HD calls abroad.',
                    'বিদেশে গিয়ে নতুন সিম কেনার ঝামেলা ছাড়াই ব্যাংক ওটিপি এবং হোয়াটসঅ্যাপ ব্যবহার করুন।'
                  )}
                </p>

                <div className="space-y-2 text-xs text-slate-300 pt-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>{t('Free Incoming SMS worldwide', 'বিশ্বের যেকোনো দেশে ফ্রি ইনকামিং এসএমএস')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>{t('Activate anytime dialing *123*8#', '*123*8# ডায়াল করে চালু করুন')}</span>
                  </div>
                </div>
              </div>

              {/* Roaming Quick Selector */}
              <div className="lg:col-span-6 bg-slate-800/90 rounded-2xl p-6 border border-slate-700 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                    {t('Select Destination Country', 'ভ্রমণস্থল দেশ নির্বাচন করুন')}
                  </label>
                  <select
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-xl text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-[#ED1C24]"
                  >
                    <option value="Saudi Arabia">🇸🇦 Saudi Arabia (Hajj & Umrah)</option>
                    <option value="India">🇮🇳 India (Airtel Network)</option>
                    <option value="United Arab Emirates">🇦🇪 UAE (Dubai, Abu Dhabi)</option>
                    <option value="Malaysia">🇲🇾 Malaysia</option>
                    <option value="Singapore">🇸🇬 Singapore</option>
                    <option value="United Kingdom">🇬🇧 United Kingdom</option>
                    <option value="United States">🇺🇸 United States & Canada</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                    {t('Cirkle / Airtel Mobile Number', 'সার্কেল / রবি মোবাইল নম্বর')}
                  </label>
                  <input
                    type="tel"
                    placeholder="016XXXXXXXX / 018XXXXXXXX"
                    value={roamingPhone}
                    onChange={(e) => setRoamingPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-xl text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-[#ED1C24]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase mb-1">
                    {t('Select Recommended Roaming Pack', 'রোমিং প্যাক নির্বাচন')}
                  </label>
                  <select
                    value={roamingPack}
                    onChange={(e) => setRoamingPack(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-xl text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-[#ED1C24]"
                  >
                    <option value="Saudi Arabia Hajj Pack">10GB Data + 100 Mins (30 Days) - ৳1999</option>
                    <option value="India Daily Pass">Unlimited Data + 20 Mins (24 Hours) - ৳250</option>
                    <option value="7-Day Global Roaming">5GB Global Data (7 Days) - ৳999</option>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => alert(t(`Roaming requested for ${roamingPhone || 'your number'} in ${selectedCountry}!`, `রোমিং অ্যাক্টিভেশন সফল!`))}
                  className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Plane className="w-4 h-4" />
                  <span>{t('Activate Roaming Now', 'রোমিং সক্রিয় করুন')}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
