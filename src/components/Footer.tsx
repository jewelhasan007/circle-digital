import React from 'react';
import { 
  Smartphone, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  ShieldCheck, 
  ArrowUp,
  Download,
  QrCode
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (tabId: string) => void;
  onOpenCareLocator: () => void;
  onOpenUssdModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenCareLocator,
  onOpenUssdModal
}) => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs pt-12 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        {/* App Download Banner */}
        <div className="bg-gradient-to-r from-red-950 via-slate-900 to-slate-900 rounded-3xl p-6 sm:p-8 border border-red-900/40 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 bg-rose-950/80 px-2.5 py-0.5 rounded-full border border-rose-800/40">
              {t('Available on iOS & Android', 'আইওএস ও অ্যান্ড্রয়েডে ডাউনলোড করুন')}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white font-display">
              {t('Download the MyCirkle App for Exclusive Discounts', 'মাইসার্কেল অ্যাপ ডাউনলোড করুন')}
            </h3>
            <p className="text-slate-300 text-xs max-w-xl">
              {t(
                'No more memorizing complicated codes or waiting in queue at the call center! MyCirkle App is the one-stop single destination for meeting all your mobile and lifestyle needs.',
                'কোড মুখস্থ করার ঝামেলা ছাড়াই সব অফার ও রিচার্জ করুন এক ক্লিকে মাইসার্কেল অ্যাপে।'
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://play.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl border border-white/15 transition-all"
            >
              <div className="text-left">
                <span className="text-[9px] text-slate-400 block uppercase">GET IT ON</span>
                <span className="text-xs font-bold font-display">Google Play</span>
              </div>
            </a>

            <a
              href="https://apple.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl border border-white/15 transition-all"
            >
              <div className="text-left">
                <span className="text-[9px] text-slate-400 block uppercase">Download on the</span>
                <span className="text-xs font-bold font-display">App Store</span>
              </div>
            </a>
          </div>
        </div>

        {/* Main Footer Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand Info */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#ED1C24] flex items-center justify-center text-white font-extrabold">
                <div className="w-3.5 h-3.5 rounded-full border-2 border-white flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-white"></div>
                </div>
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white font-display">
                cirkle<span className="text-[#ED1C24]">.</span>digital
              </span>
            </div>

            <p className="text-slate-400 leading-relaxed text-xs max-w-sm">
              {t(
                'Cirkle is Bangladesh’s fastest growing digital youth & lifestyle telecom portal, powered by the extensive network infrastructure of Robi Axiata PLC.',
                'সার্কেল রবি আজিয়াটা পিএলসির নির্ভরযোগ্য ৪.৫জি/৫জি নেটওয়ার্কের আওতাভুক্ত একটি স্মার্ট ডিজিটাল প্ল্যাটফর্ম।'
              )}
            </p>

            <div className="pt-1 text-slate-400 space-y-1 text-xs">
              <p>📍 {t('Robi Corporate HQ, 53 Gulshan South Avenue, Dhaka 1212', 'রবি কর্পোরেট অফিস, ৫৩ গুলশান সাউথ এভিনিউ, ঢাকা')}</p>
              <p>📞 {t('Helpdesk: Dial 121 or +880 1819 400400', 'হেল্পডেস্ক: ১২১ বা +৮৮০ ১৮১৯ ৪০০৪০০')}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-display">
              {t('Products & Services', 'সেবা ও পণ্য')}
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('recharge')} className="hover:text-white transition-colors cursor-pointer">
                  {t('Online Recharge', 'অনলাইন রিচার্জ')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('offers')} className="hover:text-white transition-colors cursor-pointer">
                  {t('Super Deals & Packs', 'সুপার ডিলস')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('packwizard')} className="hover:text-white transition-colors cursor-pointer">
                  {t('Custom Pack Wizard', 'কাস্টম প্যাক বিল্ডার')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('sim')} className="hover:text-white transition-colors cursor-pointer">
                  {t('Cirkle eSIM Activation', 'ই-সিম সংযোগ')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('sim')} className="hover:text-white transition-colors cursor-pointer">
                  {t('International Roaming', 'আন্তর্জাতিক রোমিং')}
                </button>
              </li>
            </ul>
          </div>

          {/* Help & Support */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-display">
              {t('Help & Support', 'সহায়তা ও সেবা')}
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={onOpenCareLocator} className="hover:text-white transition-colors cursor-pointer">
                  {t('Care Locator & Lounges', 'কেয়ার সেন্টার লোকেশন')}
                </button>
              </li>
              <li>
                <button onClick={onOpenUssdModal} className="hover:text-white transition-colors cursor-pointer">
                  {t('USSD Codes Directory', 'ইউএসএসডি কোড তালিকা')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('support')} className="hover:text-white transition-colors cursor-pointer">
                  {t('FAQs & Troubleshooting', 'সাধারণ জিজ্ঞাসা')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('lifestyle')} className="hover:text-white transition-colors cursor-pointer">
                  {t('Bdtickets.com Ticketing', 'বিডিটিকেটস টিকেটিং')}
                </button>
              </li>
            </ul>
          </div>

          {/* Corporate & Legal */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-display">
              {t('Corporate & Legal', 'করপোরেট ও শর্তাবলি')}
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="https://www.robi.com.bd" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  {t('About Robi Axiata PLC', 'রবি আজিয়াটা পিএলসি')}
                </a>
              </li>
              <li>
                <a href="https://axentec.com.bd" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  {t('Axentec ICT Solutions', 'অ্যাক্সেনটেক আইসিটি')}
                </a>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer">
                  {t('Privacy Policy & Cookies', 'গোপনীয়তা নীতি')}
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer">
                  {t('Terms & Conditions', 'শর্তাবলি ও নিয়মাবলি')}
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer">
                  {t('BTRC Directives', 'বিটিআরসি নির্দেশনা')}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright and back to top */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400">
          <p>© 2025–2026 Cirkle / Robi Axiata PLC. All rights reserved. Licensed by BTRC.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl transition-all cursor-pointer"
          >
            <span>{t('Back to Top', 'উপরে যান')}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
