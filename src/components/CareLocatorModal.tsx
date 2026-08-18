import React, { useState } from 'react';
import { 
  MapPin, 
  Search, 
  Phone, 
  Clock, 
  Navigation, 
  X, 
  ExternalLink,
  Building
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CARE_CENTERS } from '../data/mockData';

interface CareLocatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CareLocatorModal: React.FC<CareLocatorModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const [selectedDivision, setSelectedDivision] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const divisions = ['All', 'Dhaka', 'Chittagong', 'Sylhet', 'Rajshahi', 'Khulna'];

  const filteredCenters = CARE_CENTERS.filter((c) => {
    const matchesDiv = selectedDivision === 'All' || c.division.toLowerCase() === selectedDivision.toLowerCase();
    const matchesSearch = 
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDiv && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-red-100 text-[#ED1C24] flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 font-display">
                {t('Cirkle Care & Customer Experience Locator', 'সার্কেল কেয়ার সেন্টার ও লাউঞ্জ')}
              </h3>
              <p className="text-xs text-slate-500">
                {t('Find nearest flagship care center for SIM, biometric & technical help', 'নিকটস্থ কেয়ার সেন্টারের ঠিকানা ও সময়সূচি')}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-200 text-slate-500 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Controls */}
        <div className="p-4 sm:p-5 border-b border-slate-100 bg-white space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder={t('Search area, road or care name...', 'এলাকা বা কেয়ার সেন্টারের নাম লিখুন...')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#ED1C24]"
              />
            </div>

            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {divisions.map((div) => (
                <button
                  key={div}
                  onClick={() => setSelectedDivision(div)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    selectedDivision === div
                      ? 'bg-[#ED1C24] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {div}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Centers List */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-3 max-h-[55vh]">
          {filteredCenters.length === 0 ? (
            <div className="text-center py-10 text-slate-400 text-sm">
              {t('No care center found in this area.', 'কোনো কেয়ার সেন্টার পাওয়া যায়নি।')}
            </div>
          ) : (
            filteredCenters.map((center) => (
              <div
                key={center.id}
                className="p-4 sm:p-5 rounded-2xl border border-slate-200 hover:border-[#ED1C24]/50 bg-white hover:bg-red-50/20 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-[#ED1C24]" />
                    <h4 className="text-sm font-bold text-slate-900">{center.name}</h4>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.2 bg-slate-100 text-slate-600 rounded">
                      {center.division}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span>{center.address}</span>
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500 pt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {center.hours}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-3 h-3 text-slate-400" />
                      {center.phone}
                    </span>
                  </div>
                </div>

                <div className="flex sm:flex-col gap-2 shrink-0">
                  <a
                    href={`https://maps.google.com/?q=${center.lat},${center.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-initial px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-[#ED1C24] hover:text-white text-slate-800 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>{t('Directions', 'ম্যাপে দেখুন')}</span>
                  </a>
                  <a
                    href={`tel:${center.phone.replace(/\s+/g, '')}`}
                    className="flex-1 sm:flex-initial px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 border border-slate-200"
                  >
                    <Phone className="w-3.5 h-3.5 text-slate-500" />
                    <span>{t('Call Care', 'কল করুন')}</span>
                  </a>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
          <span>{t('24/7 Helpline: Dial 121 (From Cirkle) or 01819400400', 'সার্বক্ষণিক হেল্পলাইন: ১২১ ডায়াল করুন')}</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 cursor-pointer"
          >
            {t('Done', 'সম্পন্ন')}
          </button>
        </div>
      </div>
    </div>
  );
};
