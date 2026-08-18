import React, { useState } from 'react';
import { 
  User, 
  Smartphone, 
  ShieldCheck, 
  X, 
  ArrowRight, 
  Zap, 
  LogOut,
  Clock,
  Wifi,
  PhoneCall,
  MessageSquare
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UserAccount } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserAccount;
  onLoginSuccess: (user: UserAccount) => void;
  onLogout: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  user,
  onLoginSuccess,
  onLogout
}) => {
  const { t } = useLanguage();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length < 11) {
      alert(t('Please enter a valid 11-digit mobile number', 'সঠিক মোবাইল নম্বর দিন'));
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
    }, 600);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const authenticatedUser: UserAccount = {
        phoneNumber: phoneNumber || '01688123456',
        name: 'Jewel Hasan',
        balance: 148.50,
        dataRemaining: '18.4 GB',
        minutesRemaining: 340,
        smsRemaining: 95,
        validityDate: '28 Sep 2026',
        isLoggedIn: true
      };
      onLoginSuccess(authenticatedUser);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-150">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {user.isLoggedIn ? (
          /* Logged In Dashboard View */
          <div className="space-y-5">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-12 h-12 rounded-2xl bg-red-100 text-[#ED1C24] flex items-center justify-center font-extrabold text-lg">
                {user.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">{user.name}</h3>
                <span className="text-xs font-mono text-slate-500">{user.phoneNumber}</span>
              </div>
            </div>

            {/* Balances Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 bg-red-50 rounded-2xl border border-red-100">
                <span className="text-[11px] text-slate-500 font-semibold block">{t('Main Balance', 'মেইন ব্যালেন্স')}</span>
                <strong className="text-xl font-extrabold text-[#ED1C24] block">৳{user.balance.toFixed(2)}</strong>
                <span className="text-[10px] text-slate-400 font-medium">{t('Valid till: ', 'মেয়াদ: ')}{user.validityDate}</span>
              </div>

              <div className="p-3.5 bg-blue-50 rounded-2xl border border-blue-100">
                <span className="text-[11px] text-slate-500 font-semibold block">{t('Data Remaining', 'অবশিষ্ট ডাটা')}</span>
                <strong className="text-xl font-extrabold text-blue-600 block">{user.dataRemaining}</strong>
                <span className="text-[10px] text-slate-400 font-medium">4G Ultra Speed</span>
              </div>

              <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-100">
                <span className="text-[11px] text-slate-500 font-semibold block">{t('Minutes Remaining', 'অবশিষ্ট মিনিট')}</span>
                <strong className="text-xl font-extrabold text-emerald-600 block">{user.minutesRemaining} Mins</strong>
                <span className="text-[10px] text-slate-400 font-medium">{t('Any Local Net', 'যেকোনো লোকাল')}</span>
              </div>

              <div className="p-3.5 bg-purple-50 rounded-2xl border border-purple-100">
                <span className="text-[11px] text-slate-500 font-semibold block">{t('SMS Remaining', 'অবশিষ্ট এসএমএস')}</span>
                <strong className="text-xl font-extrabold text-purple-600 block">{user.smsRemaining} SMS</strong>
                <span className="text-[10px] text-slate-400 font-medium">Standard</span>
              </div>
            </div>

            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={() => { onLogout(); onClose(); }}
                className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{t('Sign Out', 'সাইন আউট')}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 rounded-xl bg-[#ED1C24] hover:bg-red-700 text-white font-bold text-xs shadow-md shadow-red-600/20 cursor-pointer"
              >
                {t('Close', 'বন্ধ করুন')}
              </button>
            </div>
          </div>
        ) : (
          /* Sign in Step */
          <div>
            {step === 'phone' ? (
              <form onSubmit={handleSendOtp} className="space-y-5">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-red-100 text-[#ED1C24] flex items-center justify-center mb-3">
                    <User className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 font-display">
                    {t('Sign in to MyCirkle Account', 'মাইসার্কেল একাউন্টে লগইন')}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {t('Enter your mobile number to check real-time balance and manage packs', 'ব্যালেন্স ও প্যাক দেখতে মোবাইল নম্বর দিন')}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    {t('Cirkle / Robi Mobile Number', 'মোবাইল নম্বর')}
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3.5 text-xs font-bold text-slate-500">+88</span>
                    <input
                      type="tel"
                      placeholder="016XXXXXXXX"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 11))}
                      required
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ED1C24]"
                      autoFocus
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading || phoneNumber.length < 11}
                  className="w-full py-3.5 rounded-xl bg-[#ED1C24] hover:bg-red-700 text-white font-extrabold text-sm shadow-md shadow-red-600/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <span>{t('Sending OTP...', 'ওটিপি পাঠানো হচ্ছে...')}</span>
                  ) : (
                    <>
                      <span>{t('Send Verification OTP', 'ওটিপি কোড পাঠান')}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-5 text-center">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-2">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 font-display">
                    {t('Enter 6-Digit OTP', '৬ ডিজিটের ওটিপি লিখুন')}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {t(`Sent to +88 ${phoneNumber}`, `+৮৮ ${phoneNumber} নম্বরে পাঠানো হয়েছে`)}
                  </p>
                </div>

                <input
                  type="text"
                  maxLength={6}
                  placeholder="123456"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  required
                  className="w-44 text-center tracking-[0.4em] text-2xl font-black font-mono py-2.5 bg-slate-100 border-2 border-slate-300 rounded-xl focus:outline-none focus:border-[#ED1C24] mx-auto block"
                  autoFocus
                />

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setStep('phone')}
                    className="flex-1 py-3 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
                  >
                    {t('Back', 'পেছনে')}
                  </button>
                  <button
                    type="submit"
                    disabled={loading || otp.length < 4}
                    className="flex-1 py-3 rounded-xl bg-[#ED1C24] hover:bg-red-700 text-white font-bold text-xs shadow-md shadow-red-600/30 flex items-center justify-center gap-1.5 disabled:opacity-50"
                  >
                    {loading ? t('Verifying...', 'যাচাই হচ্ছে...') : t('Login', 'লগইন')}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
