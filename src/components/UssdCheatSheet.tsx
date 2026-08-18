import React, { useState } from 'react';
import { 
  Hash, 
  Copy, 
  Check, 
  X, 
  Smartphone, 
  Zap, 
  ShieldAlert,
  Search
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { USSD_CODES } from '../data/mockData';

interface UssdCheatSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UssdCheatSheet: React.FC<UssdCheatSheetProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  if (!isOpen) return null;

  const extraCodes = [
    ...USSD_CODES,
    { code: '*2#', purpose: { en: 'Check Own Mobile Number', bn: 'নিজের মোবাইল নম্বর জানুন' }, category: 'balance' as const },
    { code: '*123*6*1#', purpose: { en: 'Stop Promotional SMS (Do Not Disturb)', bn: 'বিজ্ঞাপনী এসএমএস বন্ধ করুন (ডিএনডি)' }, category: 'vas' as const },
    { code: '*123*2*1#', purpose: { en: 'Missed Call Alert Service', bn: 'মিসড কল এলার্ট সার্ভিস চালু' }, category: 'vas' as const }
  ];

  const filtered = extraCodes.filter(
    c => c.code.includes(search) || 
         c.purpose.en.toLowerCase().includes(search.toLowerCase()) || 
         c.purpose.bn.toLowerCase().includes(search.toLowerCase())
  );

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-150 max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-red-100 text-[#ED1C24] flex items-center justify-center">
              <Hash className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 font-display">
                {t('Cirkle USSD Short Codes Directory', 'ইউএসএসডি শর্টকোড ডিরেক্টরি')}
              </h3>
              <p className="text-xs text-slate-500">
                {t('Dial free without internet to check balance and manage services', 'ব্যালেন্স ও সার্ভিস সহজে চেক করার কোড')}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="py-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder={t('Search code or service e.g. balance, loan, data...', 'কোড বা সার্ভিস খুঁজুন...')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#ED1C24]"
            />
          </div>
        </div>

        {/* Codes List */}
        <div className="overflow-y-auto flex-1 space-y-2 pr-1 my-2">
          {filtered.map((item) => (
            <div
              key={item.code}
              className="p-3.5 rounded-2xl bg-slate-50 hover:bg-red-50/50 border border-slate-200/80 hover:border-red-200 transition-all flex items-center justify-between"
            >
              <div>
                <span className="text-sm font-black font-mono text-[#ED1C24] block tracking-wide">
                  {item.code}
                </span>
                <span className="text-xs font-medium text-slate-700">
                  {t(item.purpose.en, item.purpose.bn)}
                </span>
              </div>

              <button
                onClick={() => handleCopy(item.code)}
                className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
              >
                {copiedCode === item.code ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-600">{t('Copied', 'কপি হয়েছে')}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    <span>{t('Copy', 'কপি')}</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>{t('All codes are standard BTRC approved', 'বিটিআরসি অনুমোদিত শর্টকোড')}</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 cursor-pointer"
          >
            {t('Close', 'বন্ধ করুন')}
          </button>
        </div>
      </div>
    </div>
  );
};
