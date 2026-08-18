import React, { useState } from 'react';
import { 
  CreditCard, 
  CheckCircle2, 
  ShieldCheck, 
  X, 
  ArrowRight, 
  Sparkles, 
  FileText, 
  Download,
  AlertCircle,
  Clock,
  Phone,
  RotateCcw
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { OfferPack } from '../types';

interface RechargeModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  phoneNumber: string;
  pack?: OfferPack;
  onRechargeSuccess: (receipt: any) => void;
}

export const RechargeModal: React.FC<RechargeModalProps> = ({
  isOpen,
  onClose,
  amount,
  phoneNumber,
  pack,
  onRechargeSuccess
}) => {
  const { t } = useLanguage();

  const [paymentMethod, setPaymentMethod] = useState<'bkash' | 'nagad' | 'rocket' | 'upay' | 'card'>('bkash');
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState<string | null>(null);

  // Payment simulator step: 'select' -> 'otp' -> 'success'
  const [step, setStep] = useState<'select' | 'otp' | 'success'>('select');
  const [walletPhone, setWalletPhone] = useState(phoneNumber || '01688123456');
  const [otpValue, setOtpValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [txId, setTxId] = useState('');

  if (!isOpen) return null;

  const finalPayable = Math.max(amount - discount, 0);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (code === 'CIRKLE50' || code === 'SAVE50') {
      const disc = Math.min(50, Math.round(amount * 0.2));
      setDiscount(disc);
      setCouponMessage(t(`Coupon applied! Saved ৳${disc}`, `কুপন সফল! ৳${disc} ছাড়`));
    } else if (code === 'CIRKLE10' || code === 'WELCOME10') {
      const disc = Math.round(amount * 0.1);
      setDiscount(disc);
      setCouponMessage(t(`10% Discount applied! Saved ৳${disc}`, `১০% ছাড় সফল! ৳${disc} সাশ্রয়`));
    } else {
      setCouponMessage(t('Invalid or expired coupon code', 'অকার্যকর কুপন কোড'));
    }
  };

  const handleProceedToOtp = () => {
    if (!walletPhone) {
      alert(t('Please enter payment mobile number', 'পেমেন্ট মোবাইল নম্বর দিন'));
      return;
    }
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep('otp');
    }, 700);
  };

  const handleVerifyOtp = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const generatedTxId = `TXN-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
      setTxId(generatedTxId);
      setIsProcessing(false);
      setStep('success');

      const receipt = {
        txId: generatedTxId,
        amount: finalPayable,
        phoneNumber,
        packName: pack ? pack.title.en : 'Main Balance Recharge',
        paymentMethod,
        date: new Date().toLocaleString()
      };
      onRechargeSuccess(receipt);
    }, 1000);
  };

  const handleResetAndClose = () => {
    setStep('select');
    setOtpValue('');
    setDiscount(0);
    setCouponCode('');
    setCouponMessage(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* 1. SELECT PAYMENT METHOD STEP */}
        {step === 'select' && (
          <div className="space-y-5">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#ED1C24] bg-red-50 px-2 py-0.5 rounded">
                {t('Secure Checkout', 'নিরাপদ চেকআউট')}
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-1 font-display">
                {t('Complete Recharge Payment', 'রিচার্জ সম্পন্ন করুন')}
              </h3>
            </div>

            {/* Order Summary Card */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">{t('Target Mobile Number:', 'মোবাইল নম্বর:')}</span>
                <strong className="text-slate-900 font-mono text-sm">{phoneNumber}</strong>
              </div>
              {pack ? (
                <div className="flex justify-between">
                  <span className="text-slate-500">{t('Selected Pack:', 'নির্বাচিত প্যাক:')}</span>
                  <strong className="text-slate-900">{t(pack.title.en, pack.title.bn)}</strong>
                </div>
              ) : (
                <div className="flex justify-between">
                  <span className="text-slate-500">{t('Recharge Type:', 'রিচার্জ ধরন:')}</span>
                  <strong className="text-slate-900">{t('Main Account Balance', 'মেইন একাউন্ট ব্যালেন্স')}</strong>
                </div>
              )}
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>{t('Coupon Discount:', 'কুপন ডিসকাউন্ট:')}</span>
                  <span>- ৳{discount}</span>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-slate-200 text-sm">
                <span className="font-bold text-slate-700">{t('Total Payable:', 'মোট প্রদেয়:')}</span>
                <strong className="text-lg font-black text-[#ED1C24]">৳{finalPayable}</strong>
              </div>
            </div>

            {/* Promo Code input */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                placeholder={t('Enter Promo Code (e.g. CIRKLE50)', 'প্রমো কোড লিখুন (যেমন CIRKLE50)')}
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs uppercase font-semibold focus:outline-none focus:ring-2 focus:ring-[#ED1C24]"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                {t('Apply', 'প্রয়োগ')}
              </button>
            </form>
            {couponMessage && (
              <p className="text-[11px] font-semibold text-emerald-600">{couponMessage}</p>
            )}

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase">
                {t('Choose Payment Method', 'পেমেন্ট মাধ্যম বেছে নিন')}
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {/* bKash */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('bkash')}
                  className={`p-3 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                    paymentMethod === 'bkash'
                      ? 'border-pink-500 bg-pink-50/50 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="block font-black text-pink-600 text-sm">bKash</span>
                  <span className="text-[10px] text-slate-400 font-semibold">{t('Wallet', 'বিকাশ')}</span>
                </button>

                {/* Nagad */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('nagad')}
                  className={`p-3 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                    paymentMethod === 'nagad'
                      ? 'border-orange-500 bg-orange-50/50 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="block font-black text-orange-600 text-sm">Nagad</span>
                  <span className="text-[10px] text-slate-400 font-semibold">{t('Wallet', 'নগদ')}</span>
                </button>

                {/* Rocket */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('rocket')}
                  className={`p-3 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                    paymentMethod === 'rocket'
                      ? 'border-purple-500 bg-purple-50/50 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="block font-black text-purple-600 text-sm">Rocket</span>
                  <span className="text-[10px] text-slate-400 font-semibold">{t('DBBL', 'রকেট')}</span>
                </button>

                {/* Upay */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upay')}
                  className={`p-3 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                    paymentMethod === 'upay'
                      ? 'border-blue-500 bg-blue-50/50 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="block font-black text-blue-600 text-sm">Upay</span>
                  <span className="text-[10px] text-slate-400 font-semibold">{t('UCB', 'উপায়')}</span>
                </button>

                {/* Cards */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-2xl border-2 text-center transition-all cursor-pointer col-span-2 sm:col-span-2 ${
                    paymentMethod === 'card'
                      ? 'border-slate-900 bg-slate-100 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="block font-bold text-slate-800 text-sm">Visa / Mastercard / Amex</span>
                  <span className="text-[10px] text-slate-400 font-semibold">{t('Debit & Credit Cards', 'ডেবিট ও ক্রেডিট কার্ড')}</span>
                </button>
              </div>
            </div>

            {/* Wallet phone number */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                {t(`${paymentMethod.toUpperCase()} Account Number`, `${paymentMethod.toUpperCase()} একাউন্ট নম্বর`)}
              </label>
              <input
                type="tel"
                value={walletPhone}
                onChange={(e) => setWalletPhone(e.target.value)}
                placeholder="01XXXXXXXXX"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#ED1C24]"
              />
            </div>

            <button
              type="button"
              id="proceed-otp-btn"
              onClick={handleProceedToOtp}
              disabled={isProcessing}
              className="w-full py-4 rounded-xl bg-[#ED1C24] hover:bg-red-700 text-white font-extrabold text-sm shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 cursor-pointer active:scale-99 transition-all disabled:opacity-50"
            >
              {isProcessing ? (
                <span>{t('Connecting Gateway...', 'গেটওয়ে যুক্ত হচ্ছে...')}</span>
              ) : (
                <>
                  <span>{t(`Pay ৳${finalPayable} via ${paymentMethod.toUpperCase()}`, `${paymentMethod.toUpperCase()} দিয়ে ৳${finalPayable} পরিশোধ করুন`)}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}

        {/* 2. OTP VALIDATION STEP */}
        {step === 'otp' && (
          <div className="space-y-5 text-center py-4">
            <div className="w-14 h-14 rounded-2xl bg-red-100 text-[#ED1C24] flex items-center justify-center mx-auto">
              <ShieldCheck className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-slate-900 font-display">
                {t('Enter Payment Verification OTP', 'ওটিপি ভেরিফিকেশন কোড লিখুন')}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {t(`A 6-digit verification code was sent to ${walletPhone}`, `${walletPhone} নম্বরে ৬ ডিজিটের ওটিপি পাঠানো হয়েছে`)}
              </p>
            </div>

            <div className="py-2">
              <input
                type="text"
                maxLength={6}
                placeholder="123456"
                value={otpValue}
                onChange={(e) => setOtpValue(e.target.value.replace(/\D/g, ''))}
                className="w-48 text-center tracking-[0.5em] text-2xl font-black font-mono py-3 bg-slate-100 border-2 border-slate-300 rounded-2xl focus:outline-none focus:border-[#ED1C24]"
                autoFocus
              />
              <span className="text-[11px] text-slate-400 block mt-2 font-mono">
                {t('Demo hint: Any 6 digits or 123456', 'ডেমো হিন্ট: যেকোনো ৬ ডিজিট')}
              </span>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep('select')}
                className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
              >
                {t('Back', 'পেছনে')}
              </button>
              <button
                type="button"
                id="verify-otp-btn"
                onClick={handleVerifyOtp}
                disabled={isProcessing || otpValue.length < 4}
                className="flex-1 py-3 rounded-xl bg-[#ED1C24] hover:bg-red-700 text-white font-bold text-xs shadow-md shadow-red-600/30 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isProcessing ? (
                  <span>{t('Confirming Payment...', 'যাচাই হচ্ছে...')}</span>
                ) : (
                  <span>{t('Confirm & Recharge', 'নিশ্চিত করুন')}</span>
                )}
              </button>
            </div>
          </div>
        )}

        {/* 3. SUCCESS INVOICE RECEIPT STEP */}
        {step === 'success' && (
          <div className="space-y-5 text-center py-2">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto animate-in zoom-in-50 duration-300">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h3 className="text-2xl font-black text-slate-900 font-display">
                {t('Recharge Successful!', 'রিচার্জ সফল হয়েছে!')}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {t('The requested balance / pack has been credited to your mobile number.', 'আপনার নম্বরে কাঙ্ক্ষিত ব্যালেন্স/প্যাক সক্রিয় হয়েছে।')}
              </p>
            </div>

            {/* Digital Receipt Card */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-left space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">{t('Transaction ID:', 'ট্রানজেকশন আইডি:')}</span>
                <strong className="text-slate-900 font-mono">{txId}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t('Mobile Number:', 'মোবাইল নম্বর:')}</span>
                <strong className="text-slate-900 font-mono">{phoneNumber}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t('Amount Paid:', 'পরিশোধিত মূল্য:')}</span>
                <strong className="text-[#ED1C24] font-black">৳{finalPayable}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t('Payment Method:', 'পেমেন্ট মাধ্যম:')}</span>
                <strong className="uppercase text-slate-900">{paymentMethod}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t('Date & Time:', 'তারিখ ও সময়:')}</span>
                <span className="text-slate-600">{new Date().toLocaleString()}</span>
              </div>
            </div>

            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={() => alert(t('Receipt PDF simulated and downloaded!', 'রসিদ ডাউনলোড সম্পন্ন!'))}
                className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t('Download Receipt', 'রসিদ ডাউনলোড')}</span>
              </button>
              <button
                type="button"
                id="done-recharge-modal-btn"
                onClick={handleResetAndClose}
                className="flex-1 py-3 rounded-xl bg-[#ED1C24] hover:bg-red-700 text-white font-bold text-xs shadow-md shadow-red-600/20 cursor-pointer"
              >
                {t('Done', 'সম্পন্ন')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
