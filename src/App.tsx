import React, { useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { QuickRecharge } from './components/QuickRecharge';
import { PackWizard } from './components/PackWizard';
import { OffersSection } from './components/OffersSection';
import { SimServices } from './components/SimServices';
import { LifestyleSection } from './components/LifestyleSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { RechargeModal } from './components/RechargeModal';
import { AuthModal } from './components/AuthModal';
import { CareLocatorModal } from './components/CareLocatorModal';
import { UssdCheatSheet } from './components/UssdCheatSheet';
import { OfferPack, UserAccount, SimPlan } from './types';
import { CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';

const MainApp: React.FC = () => {
  const { t } = useLanguage();

  // Active navigation tab
  const [activeTab, setActiveTab] = useState<string>('home');

  // User auth state
  const [user, setUser] = useState<UserAccount>({
    phoneNumber: '01688990712',
    name: 'Guest User',
    balance: 85.00,
    dataRemaining: '12.5 GB',
    minutesRemaining: 180,
    smsRemaining: 50,
    validityDate: '15 Oct 2026',
    isLoggedIn: false
  });

  // Modal states
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCareLocatorOpen, setIsCareLocatorOpen] = useState(false);
  const [isUssdOpen, setIsUssdOpen] = useState(false);

  // Recharge Modal State
  const [isRechargeModalOpen, setIsRechargeModalOpen] = useState(false);
  const [rechargeAmount, setRechargeAmount] = useState<number>(100);
  const [rechargePhone, setRechargePhone] = useState<string>('01688990712');
  const [selectedPack, setSelectedPack] = useState<OfferPack | undefined>(undefined);

  // Global Notification Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Handlers
  const handleInitiateRecharge = (amount: number, phone: string, pack?: OfferPack) => {
    setRechargeAmount(amount);
    setRechargePhone(phone || user.phoneNumber);
    setSelectedPack(pack);
    setIsRechargeModalOpen(true);
  };

  const handleSelectPack = (pack: OfferPack) => {
    setSelectedPack(pack);
    setRechargeAmount(pack.price);
    setIsRechargeModalOpen(true);
  };

  const handleWizardBuyPack = (customPack: any) => {
    const virtualPack: OfferPack = {
      id: 'custom-' + Date.now(),
      title: {
        en: `Custom Pack (${customPack.dataGB}GB + ${customPack.minutes}Mins)`,
        bn: `কাস্টম প্যাক (${customPack.dataGB}জিবি + ${customPack.minutes}মিনিট)`
      },
      data: `${customPack.dataGB} GB`,
      minutes: customPack.minutes,
      sms: customPack.sms,
      validity: `${customPack.validityDays} Days`,
      validityDays: customPack.validityDays,
      price: customPack.totalPrice,
      ussdCode: '*123*00#',
      category: 'combo',
      features: ['Personalized Bundle', 'Instant Activation'],
      description: {
        en: 'Customized bundle crafted with Pack Wizard.',
        bn: 'প্যাক উইজার্ড দিয়ে তৈরি কাস্টমাইজড প্যাক।'
      }
    };
    setSelectedPack(virtualPack);
    setRechargeAmount(customPack.totalPrice);
    setIsRechargeModalOpen(true);
  };

  const handleOrderSim = (plan: SimPlan, details: any) => {
    triggerToast(
      t(
        `SIM order placed for ${details.selectedNumber}! Delivery scheduled to ${details.deliveryAddress}.`,
        `${details.selectedNumber} নম্বরের সিম অর্ডার সফল হয়েছে! ঠিকানায় পাঠানো হচ্ছে।`
      )
    );
  };

  const handleRechargeSuccess = (receipt: any) => {
    setUser(prev => ({
      ...prev,
      balance: prev.balance + receipt.amount
    }));
    triggerToast(
      t(
        `Recharge of ৳${receipt.amount} successful on ${receipt.phoneNumber}!`,
        `${receipt.phoneNumber} নম্বরে ৳${receipt.amount} রিচার্জ সফল হয়েছে!`
      )
    );
  };

  const handleNavigate = (tabId: string) => {
    setActiveTab(tabId);
    if (tabId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(`${tabId}-section`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-[#ED1C24] selection:text-white">
      {/* Toast Notification Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-200">
          <div className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <p className="text-xs font-bold">{toastMessage}</p>
        </div>
      )}

      {/* Header */}
      <Header
        activeTab={activeTab}
        onSelectTab={handleNavigate}
        user={user}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenCareLocator={() => setIsCareLocatorOpen(true)}
        onOpenUssdModal={() => setIsUssdOpen(true)}
      />

      {/* Main Content Body */}
      <main className="flex-1">
        {/* Hero Carousel */}
        <HeroBanner
          onExploreOffers={() => handleNavigate('offers')}
          onOpenPackWizard={() => handleNavigate('packwizard')}
          onOpenEsim={() => handleNavigate('sim')}
        />

        {/* Quick Recharge & Instant Balance */}
        <QuickRecharge
          onInitiateRecharge={handleInitiateRecharge}
          onSelectPack={handleSelectPack}
        />

        {/* Pack Wizard (Interactive Custom Bundle Creator) */}
        <PackWizard onBuyPack={handleWizardBuyPack} />

        {/* Super Deals & Packs Grid */}
        <OffersSection onSelectPack={handleSelectPack} />

        {/* SIM & eSIM Services & Roaming */}
        <SimServices onOrderSim={handleOrderSim} />

        {/* Lifestyle & Digital Entertainment Ecosystem */}
        <LifestyleSection />

        {/* FAQ & 24/7 Helpline Support */}
        <FaqSection onOpenCareLocator={() => setIsCareLocatorOpen(true)} />
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenCareLocator={() => setIsCareLocatorOpen(true)}
        onOpenUssdModal={() => setIsUssdOpen(true)}
      />

      {/* Modals */}
      <RechargeModal
        isOpen={isRechargeModalOpen}
        onClose={() => setIsRechargeModalOpen(false)}
        amount={rechargeAmount}
        phoneNumber={rechargePhone}
        pack={selectedPack}
        onRechargeSuccess={handleRechargeSuccess}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        user={user}
        onLoginSuccess={(authedUser) => {
          setUser(authedUser);
          triggerToast(t(`Welcome back, ${authedUser.name}!`, `স্বাগতম, ${authedUser.name}!`));
        }}
        onLogout={() => {
          setUser(prev => ({ ...prev, isLoggedIn: false, name: 'Guest User' }));
          triggerToast(t('Signed out successfully', 'সাইন আউট সম্পন্ন হয়েছে'));
        }}
      />

      <CareLocatorModal
        isOpen={isCareLocatorOpen}
        onClose={() => setIsCareLocatorOpen(false)}
      />

      <UssdCheatSheet
        isOpen={isUssdOpen}
        onClose={() => setIsUssdOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <MainApp />
    </LanguageProvider>
  );
}
