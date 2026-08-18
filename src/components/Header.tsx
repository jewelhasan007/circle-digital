import React, { useState } from 'react';
import { 
  Phone, 
  Search, 
  MapPin, 
  User, 
  Menu, 
  X, 
  Globe, 
  Zap, 
  Sparkles, 
  Sliders, 
  Smartphone, 
  Compass, 
  HelpCircle,
  Hash,
  LogOut
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UserAccount } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenCareLocator: () => void;
  onOpenUssdModal: () => void;
  onOpenAuthModal: () => void;
  user: UserAccount;
  onLogout: () => void;
  onSearchSelectPack: (packId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenCareLocator,
  onOpenUssdModal,
  onOpenAuthModal,
  user,
  onLogout,
  onSearchSelectPack
}) => {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { id: 'home', labelEn: 'Home', labelBn: 'হোম', icon: Globe },
    { id: 'recharge', labelEn: 'Recharge', labelBn: 'রিচার্জ', icon: Zap },
    { id: 'offers', labelEn: 'Super Deals', labelBn: 'সুপার ডিলস', icon: Sparkles, badge: 'HOT' },
    { id: 'packwizard', labelEn: 'Pack Wizard', labelBn: 'প্যাক বিল্ডার', icon: Sliders },
    { id: 'sim', labelEn: 'SIM & eSIM', labelBn: 'সিম ও ই-সিম', icon: Smartphone },
    { id: 'lifestyle', labelEn: 'Lifestyle & VAS', labelBn: 'লাইফস্টাইল', icon: Compass },
    { id: 'support', labelEn: 'Support', labelBn: 'সাপোর্ট', icon: HelpCircle }
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs transition-all">
      {/* Top utility strip */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-300 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              {t('Official Digital Portal — Powered by Robi Axiata PLC', 'অফিশিয়াল ডিজিটাল পোর্টাল — রবি আজিয়াটা পিএলসি')}
            </span>
            <button 
              id="top-ussd-btn"
              onClick={onOpenUssdModal}
              className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer py-0.5 text-[11px] sm:text-xs"
            >
              <Hash className="w-3.5 h-3.5 text-[#ED1C24]" />
              <span>{t('USSD Codes Directory', 'ইউএসএসডি কোড ডিরেক্টরি')}</span>
            </button>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <button
              id="care-locator-top-btn"
              onClick={onOpenCareLocator}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#ED1C24]" />
              <span>{t('Care Locator', 'কেয়ার সেন্টার')}</span>
            </button>

            <div className="flex items-center bg-slate-800 rounded-md p-0.5 border border-slate-700">
              <button
                id="lang-en-btn"
                onClick={() => setLanguage('en')}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-all ${
                  language === 'en' 
                    ? 'bg-[#ED1C24] text-white shadow-xs' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                id="lang-bn-btn"
                onClick={() => setLanguage('bn')}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-all ${
                  language === 'bn' 
                    ? 'bg-[#ED1C24] text-white shadow-xs' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                বাং
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 sm:py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <button 
            id="brand-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 group cursor-pointer text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#ED1C24] to-red-500 flex items-center justify-center text-white shadow-md shadow-red-500/20 group-hover:scale-105 transition-transform">
              <div className="w-4 h-4 rounded-full border-2 border-white flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-slate-900 font-display">
                  cirkle
                </span>
                <span className="w-2 h-2 rounded-full bg-[#ED1C24] inline-block -mt-3"></span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-red-100 text-[#ED1C24] px-1.5 py-0.5 rounded ml-1">
                  Digital
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium -mt-1 hidden sm:block">
                {t('Fastest Digital Telecom', 'সবচেয়ে দ্রুত ডিজিটাল সেবা')}
              </p>
            </div>
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                onClick={() => handleNavClick(link.id)}
                className={`relative flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'text-[#ED1C24] bg-red-50/80 font-bold'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100/70'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#ED1C24]' : 'text-slate-400'}`} />
                <span>{t(link.labelEn, link.labelBn)}</span>
                {link.badge && (
                  <span className="text-[9px] font-black uppercase px-1.5 py-0.2 bg-gradient-to-r from-red-600 to-rose-600 text-white rounded-full ml-0.5 shadow-xs">
                    {link.badge}
                  </span>
                )}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#ED1C24] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Header Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Search */}
          <div className="relative">
            <button
              id="search-toggle-btn"
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all cursor-pointer"
              title={t('Search packs, offers and services', 'প্যাক ও অফার সার্চ করুন')}
            >
              <Search className="w-5 h-5" />
            </button>

            {searchOpen && (
              <div className="absolute right-0 top-12 w-72 sm:w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="flex items-center gap-2 bg-slate-100 rounded-xl px-3 py-2 mb-2">
                  <Search className="w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder={t('Search e.g. 50GB, 500 Mins, eSIM...', 'সার্চ করুন ৫০ জিবি, ৫০০ মিনিট...')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent text-sm focus:outline-none text-slate-800 placeholder-slate-400"
                    autoFocus
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="text-slate-400 hover:text-slate-600">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Quick suggestions */}
                <div className="space-y-1 text-xs">
                  <p className="text-slate-400 font-semibold uppercase px-2 py-1 text-[10px]">
                    {t('Popular Searches', 'জনপ্রিয় সার্চ')}
                  </p>
                  <button
                    onClick={() => {
                      setActiveTab('offers');
                      setSearchOpen(false);
                    }}
                    className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-red-50 hover:text-[#ED1C24] text-slate-700 flex items-center justify-between"
                  >
                    <span>🔥 30GB + 500 Mins (৳399)</span>
                    <span className="text-red-500 font-bold">Super Deal</span>
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('offers');
                      setSearchOpen(false);
                    }}
                    className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-red-50 hover:text-[#ED1C24] text-slate-700 flex items-center justify-between"
                  >
                    <span>⚡ 75GB Flash Pack (৳549)</span>
                    <span className="text-slate-400">30 Days</span>
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('sim');
                      setSearchOpen(false);
                    }}
                    className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-red-50 hover:text-[#ED1C24] text-slate-700 flex items-center justify-between"
                  >
                    <span>📲 Cirkle eSIM Instant Setup</span>
                    <span className="text-blue-500 font-medium">eSIM</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Account / Login Button */}
          {user.isLoggedIn ? (
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex flex-col text-right">
                <span className="text-xs font-bold text-slate-800">{user.name}</span>
                <span className="text-[11px] font-semibold text-[#ED1C24]">
                  ৳{user.balance.toFixed(2)} | {user.dataRemaining}
                </span>
              </div>
              <button
                id="user-profile-btn"
                onClick={onOpenAuthModal}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all cursor-pointer border border-slate-200"
              >
                <div className="w-6 h-6 rounded-full bg-[#ED1C24] text-white flex items-center justify-center text-xs font-bold">
                  {user.name.charAt(0)}
                </div>
                <span className="hidden md:inline">{user.phoneNumber}</span>
              </button>
              <button
                id="user-logout-btn"
                onClick={onLogout}
                title={t('Log Out', 'লগ আউট')}
                className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              id="login-modal-trigger-btn"
              onClick={onOpenAuthModal}
              className="flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl bg-[#ED1C24] hover:bg-red-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-red-500/20 hover:shadow-lg hover:shadow-red-500/30 transition-all cursor-pointer active:scale-98"
            >
              <User className="w-4 h-4" />
              <span>{t('Sign In', 'লগইন')}</span>
            </button>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2 animate-in slide-in-from-top-2 duration-200 shadow-xl">
          <div className="grid grid-cols-2 gap-2 mb-3">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`flex items-center gap-2 p-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                    isActive
                      ? 'bg-red-50 text-[#ED1C24] border border-red-200'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#ED1C24]' : 'text-slate-500'}`} />
                  <span>{t(link.labelEn, link.labelBn)}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <button 
              onClick={() => { onOpenCareLocator(); setMobileMenuOpen(false); }}
              className="flex items-center gap-1.5 text-slate-700 font-semibold"
            >
              <MapPin className="w-3.5 h-3.5 text-[#ED1C24]" />
              {t('Care Locator', 'কেয়ার সেন্টার')}
            </button>
            <button 
              onClick={() => { onOpenUssdModal(); setMobileMenuOpen(false); }}
              className="flex items-center gap-1.5 text-slate-700 font-semibold"
            >
              <Hash className="w-3.5 h-3.5 text-[#ED1C24]" />
              {t('USSD Codes', 'ইউএসএসডি কোড')}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
