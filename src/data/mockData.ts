import { OfferPack, SimPlan, LifestyleService, CareCenter, UssdCodeItem, FaqItem } from '../types';

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    badge: { en: 'MEGA SUPER DEAL', bn: 'মেগা সুপার ডিল' },
    title: { 
      en: 'Enjoy Non-stop Internet with 50 GB + 800 Mins', 
      bn: 'নন-স্টপ ইন্টারনেটে ৫০ জিবি + ৮০০ মিনিট' 
    },
    subtitle: { 
      en: 'Special Super Saver Bundle for 30 Days with Free OTT Subscription', 
      bn: '৩০ দিনের জন্য ফ্রি ওটিটি সাবস্ক্রিপশন সহ স্পেশাল সুপার সেভার বান্ডেল' 
    },
    price: 498,
    originalPrice: 649,
    validity: { en: '30 Days', bn: '৩০ দিন' },
    code: '*123*498#',
    ctaText: { en: 'Recharge Now', bn: 'রিচার্জ করুন' },
    accentColor: '#ED1C24',
    bgGradient: 'from-rose-950 via-red-900 to-slate-900',
    image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'slide-2',
    badge: { en: 'CIRKLE eSIM EXCLUSIVE', bn: 'সার্কেল ই-সিম স্পেশাল' },
    title: { 
      en: 'Switch to Cirkle eSIM in 2 Minutes — Instant Activation', 
      bn: 'মাত্র ২ মিনিটে সার্কেল ই-সিমে যুক্ত হোন' 
    },
    subtitle: { 
      en: 'Enjoy seamless dual-SIM connectivity, 10 GB Free Welcome Bonus data & zero plastic waste.', 
      bn: 'ডুয়েল সিম সুবিধা এবং সাথে ১০ জিবি ফ্রি ওয়েলকাম ইন্টারনেট বোনাস।' 
    },
    price: 250,
    originalPrice: 350,
    validity: { en: 'Instant Setup', bn: 'তাৎক্ষণিক সংযোগ' },
    code: 'ESIM2025',
    ctaText: { en: 'Get eSIM Now', bn: 'ই-সিম নিন' },
    accentColor: '#0284C7',
    bgGradient: 'from-slate-900 via-blue-950 to-indigo-950',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'slide-3',
    badge: { en: 'CASHBACK FESTIVAL', bn: 'ক্যাশব্যাক অফার' },
    title: { 
      en: 'Get ৳50 Instant Cashback on bKash & Nagad Recharge', 
      bn: 'বিকাশ ও নগদে রিচার্জে ৫০ টাকা ইনস্ট্যান্ট ক্যাশব্যাক' 
    },
    subtitle: { 
      en: 'Recharge any pack of ৳299 or above and get instant wallet cashback directly to your number.', 
      bn: 'যেকোনো ২৯৯+ টাকা প্যাক রিচার্জে সরাসরি ইনস্ট্যান্ট ক্যাশব্যাক উপভোগ করুন।' 
    },
    price: 299,
    validity: { en: 'Limited Period', bn: 'সীমিত সময়ের জন্য' },
    code: '*123*299#',
    ctaText: { en: 'Claim Cashback', bn: 'ক্যাশব্যাক পান' },
    accentColor: '#16A34A',
    bgGradient: 'from-slate-950 via-emerald-950 to-teal-950',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80'
  }
];

export const OFFER_PACKS: OfferPack[] = [
  {
    id: 'pack-sd-1',
    title: { en: 'Super 30GB + 500 Mins', bn: 'সুপার ৩০ জিবি + ৫০০ মিনিট' },
    category: 'superdeal',
    data: '30 GB',
    dataGb: 30,
    minutes: 500,
    sms: 100,
    validity: '30 Days',
    validityDays: 30,
    price: 399,
    originalPrice: 499,
    badge: { en: 'POPULAR DEAL', bn: 'জনপ্রিয় ডিল', color: 'bg-red-600' },
    ussdCode: '*123*399#',
    cashback: 30,
    description: { 
      en: 'All-round monthly pack with high-speed 4G data and uninterrupted voice calls to any local network.', 
      bn: 'যেকোনো লোকাল নম্বরে সেরা টকটাইম এবং দ্রুতগতির 4G ইন্টারনেট বান্ডেল।' 
    },
    features: ['30 GB 4G Internet', '500 Mins (Any Local Operator)', '100 Free SMS', 'Validity 30 Days', '৳30 Cashback on bKash'],
    popular: true
  },
  {
    id: 'pack-sd-2',
    title: { en: 'Unstoppable 75GB Flash Pack', bn: 'আনস্টপেবল ৭৫ জিবি ফ্ল্যাশ প্যাক' },
    category: 'superdeal',
    data: '75 GB',
    dataGb: 75,
    minutes: 0,
    validity: '30 Days',
    validityDays: 30,
    price: 549,
    originalPrice: 699,
    badge: { en: 'BEST VALUE', bn: 'সেরা ভ্যালু', color: 'bg-amber-600' },
    ussdCode: '*123*549#',
    cashback: 50,
    description: { 
      en: 'Heavy streamer & gamer pack. Ultra fast 4G streaming with no daily speed caps or restrictions.', 
      bn: 'গেমিং এবং অনলাইন স্ট্রিমিং এর জন্য সেরা মাসিক মেগা ইন্টারনেট প্যাক।' 
    },
    features: ['75 GB Any-use Data', 'No Speed Limits', 'Supports HD Video & Hotspot', 'Validity 30 Days', 'Free Bongo & Chorki pass'],
    popular: true
  },
  {
    id: 'pack-sd-3',
    title: { en: 'Weekly Turbo 15GB + 200 Mins', bn: 'সাপ্তাহিক টার্বো ১৫ জিবি + ২০০ মিনিট' },
    category: 'superdeal',
    data: '15 GB',
    dataGb: 15,
    minutes: 200,
    sms: 50,
    validity: '7 Days',
    validityDays: 7,
    price: 198,
    originalPrice: 249,
    badge: { en: 'HOT WEEKLY', bn: 'হট উইকলি', color: 'bg-rose-600' },
    ussdCode: '*123*198#',
    cashback: 15,
    description: { 
      en: 'Power-packed 7-day combo for your weekly travels, assignments and calling needs.', 
      bn: 'সপ্তাহের কাজের জন্য পারফেক্ট ইন্টারনেট ও টকটাইম কম্বিনেশন।' 
    },
    features: ['15 GB High Speed Data', '200 Local Minutes', '50 SMS', '7 Days Validity', 'Auto-renewal option']
  },
  {
    id: 'pack-int-1',
    title: { en: '10 GB Monthly Data', bn: '১০ জিবি মাসিক ইন্টারনেট' },
    category: 'internet',
    data: '10 GB',
    dataGb: 10,
    validity: '30 Days',
    validityDays: 30,
    price: 249,
    originalPrice: 299,
    badge: { en: 'SAVER', bn: 'সাশ্রয়ী', color: 'bg-blue-600' },
    ussdCode: '*123*249#',
    description: { en: 'Affordable monthly data pack for casual browsing, social apps, and emails.', bn: 'সোশ্যাল মিডিয়া ও ব্রাউজিং এর জন্য বাজেট ফ্রেন্ডলি মাসিক ডাটা প্যাক।' },
    features: ['10 GB 4G Data', '24 Hours Any-use', '30 Days Validity', 'Balance check *3#']
  },
  {
    id: 'pack-int-2',
    title: { en: '5 GB 3-Day Blast', bn: '৫ জিবি ৩ দিন ব্লাস্ট' },
    category: 'internet',
    data: '5 GB',
    dataGb: 5,
    validity: '3 Days',
    validityDays: 3,
    price: 68,
    originalPrice: 89,
    badge: { en: 'SHORT PACK', bn: 'শর্ট প্যাক', color: 'bg-emerald-600' },
    ussdCode: '*123*68#',
    description: { en: 'Instant short-term data boost for urgent downloads and streaming.', bn: 'দ্রুত ডাউনলোড ও জরুরি ইন্টারনেটের জন্য ৩ দিনের প্যাক।' },
    features: ['5 GB 4G Internet', '3 Days Validity', 'Instant Activation', 'Usable on all apps']
  },
  {
    id: 'pack-int-3',
    title: { en: '40 GB 15-Day Binge', bn: '৪০ জিবি ১৫ দিন বিঞ্জ' },
    category: 'internet',
    data: '40 GB',
    dataGb: 40,
    validity: '15 Days',
    validityDays: 15,
    price: 349,
    originalPrice: 420,
    badge: { en: 'MID-TERM', bn: 'মিড টার্ম', color: 'bg-purple-600' },
    ussdCode: '*123*349#',
    description: { en: 'Generous 40GB data allocation for 15 days of binge watching and work.', bn: '১৫ দিনের জন্য ৪০ জিবি নিরবচ্ছিন্ন ইন্টারনেট ব্রাউজিং।' },
    features: ['40 GB High Speed Data', '15 Days Validity', 'Zero Buffering 4G', 'USSD *123*349#']
  },
  {
    id: 'pack-com-1',
    title: { en: 'Supreme 1000 Mins + 10GB', bn: 'সুপ্রিম ১০০০ মিনিট + ১০ জিবি' },
    category: 'combo',
    data: '10 GB',
    dataGb: 10,
    minutes: 1000,
    sms: 200,
    validity: '30 Days',
    validityDays: 30,
    price: 609,
    originalPrice: 720,
    badge: { en: 'TALK-LOVER', bn: 'টক লাভার', color: 'bg-indigo-600' },
    ussdCode: '*123*609#',
    description: { en: 'Huge 1000 minutes talk time with 10GB data for power callers.', bn: 'যারা বেশি কথা বলেন তাদের জন্য ১০০০ মিনিট ও ১০ জিবি ইন্টারনেট।' },
    features: ['1000 Local Minutes (Any Net)', '10 GB 4G Data', '200 SMS', '30 Days Validity', 'Toll-free Customer Care']
  },
  {
    id: 'pack-com-2',
    title: { en: 'Smart Duo 350 Mins + 5GB', bn: 'স্মার্ট ডুও ৩৫০ মিনিট + ৫ জিবি' },
    category: 'combo',
    data: '5 GB',
    dataGb: 5,
    minutes: 350,
    sms: 50,
    validity: '30 Days',
    validityDays: 30,
    price: 298,
    originalPrice: 349,
    badge: { en: 'BALANCED', bn: 'ব্যালান্সড', color: 'bg-teal-600' },
    ussdCode: '*123*298#',
    description: { en: 'Well-balanced monthly calling and light internet pack.', bn: 'মাসিক সাশ্রয়ী কথা বলা এবং ইন্টারনেট ব্রাউজিং এর সেরা অফার।' },
    features: ['350 Any-net Minutes', '5 GB Data', '50 SMS', '30 Days Validity']
  },
  {
    id: 'pack-voi-1',
    title: { en: 'Voice 550 Mins Any Network', bn: 'ভয়েস ৫৫০ মিনিট যেকোনো নেটওয়ার্ক' },
    category: 'voice',
    data: '0 GB',
    minutes: 550,
    validity: '30 Days',
    validityDays: 30,
    price: 339,
    originalPrice: 380,
    badge: { en: 'ONLY VOICE', bn: 'শুধু টকটাইম', color: 'bg-orange-600' },
    ussdCode: '*123*339#',
    description: { en: 'Pure voice pack with crystal clear HD voice on any operator in Bangladesh.', bn: 'এইচডি ভয়েস কোয়ালিটি সহ যেকোনো লোকাল অপারেটরে কথা বলার প্যাক।' },
    features: ['550 Minutes Local Any-net', '30 Days Validity', 'Minute check *222*2#', 'No peak/off-peak limits']
  },
  {
    id: 'pack-voi-2',
    title: { en: 'Weekly 160 Mins', bn: 'সাপ্তাহিক ১৬০ মিনিট' },
    category: 'voice',
    data: '0 GB',
    minutes: 160,
    validity: '7 Days',
    validityDays: 7,
    price: 107,
    originalPrice: 120,
    ussdCode: '*123*107#',
    description: { en: 'Weekly budget talk time pack for quick family & business calls.', bn: 'সাপ্তাহিক সাশ্রয়ী টকটাইম অফার।' },
    features: ['160 Minutes Any-Net', '7 Days Validity', '10-sec Pulse applicable']
  },
  {
    id: 'pack-unl-1',
    title: { en: 'Unlimited Infinity Internet', bn: 'আনলিমিটেড ইনফিনিটি ইন্টারনেট' },
    category: 'unlimited',
    data: 'Unlimited',
    validity: '30 Days',
    validityDays: 30,
    price: 1099,
    originalPrice: 1399,
    badge: { en: 'NO EXPIRY CAP', bn: 'আনলিমিটেড', color: 'bg-cyan-600' },
    ussdCode: '*123*1099#',
    description: { en: 'True freedom with non-stop uncapped 4G bandwidth all month long.', bn: 'মাসজুড়ে সীমাহীন ইন্টারনেট ব্যবহারের দুর্দান্ত অভিজ্ঞতা।' },
    features: ['Unlimited 4G Browsing', '30 Days Validity', 'Full Speed Streaming', 'Supports Mobile Hotspot', 'Free Spotify Premium Access']
  },
  {
    id: 'pack-roam-1',
    title: { en: 'Hajj & Umrah 10GB + 100 Mins', bn: 'হজ ও ওমরাহ ১০ জিবি + ১০০ মিনিট' },
    category: 'roaming',
    data: '10 GB',
    dataGb: 10,
    minutes: 100,
    validity: '30 Days',
    validityDays: 30,
    price: 1999,
    originalPrice: 2499,
    badge: { en: 'KSA ROAMING', bn: 'সৌদি রোমিং', color: 'bg-emerald-700' },
    ussdCode: '*123*8*1#',
    description: { en: 'Stay effortlessly connected in Saudi Arabia (Makkah & Madinah) with local roaming partners.', bn: 'পবিত্র হজ ও ওমরাহ পালনে সৌদি আরবে নিরবচ্ছিন্ন যোগাযোগ।' },
    features: ['10 GB Roaming Data in KSA', '100 Calling Mins (BD + Local KSA)', '30 Days Validity', 'Free Incoming SMS', 'STC / Mobily auto-connect']
  },
  {
    id: 'pack-roam-2',
    title: { en: 'India Roaming Unlimited Day Pass', bn: 'ইন্ডিয়া রোমিং আনলিমিটেড ডে পাস' },
    category: 'roaming',
    data: 'Unlimited',
    validity: '24 Hours',
    validityDays: 1,
    price: 250,
    badge: { en: 'INDIA PASS', bn: 'ভারত স্পেশাল', color: 'bg-amber-700' },
    ussdCode: '*123*8*2#',
    description: { en: 'Daily seamless roaming across all Indian states on Airtel India network.', bn: 'ভারতে সারাদিন আনলিমিটেড ইন্টারনেট ও লোকাল কলের সুবিধা।' },
    features: ['Unlimited Data in India', '20 Local Minutes in India', '24 Hours Validity', 'Connects to Airtel 4G/5G']
  }
];

export const SIM_PLANS: SimPlan[] = [
  {
    id: 'sim-prepaid',
    type: 'prepaid',
    title: { en: 'Cirkle 4G/5G Prepaid SIM', bn: 'সার্কেল ৪জি/৫জি প্রিপেইড সিম' },
    price: 200,
    deliveryFee: 0,
    freeBonus: { en: '5 GB Data + ৳50 Main Balance Free', bn: '৫ জিবি ডাটা + ৫০ টাকা মেইন ব্যালেন্স ফ্রি' },
    features: [
      'Choose your own VIP/Lucky Number',
      'Free Home Delivery in 24 Hours',
      'Biometric Verification at doorstep',
      'Instant Access to MyCirkle App offers'
    ],
    recommended: true
  },
  {
    id: 'sim-esim',
    type: 'esim',
    title: { en: 'Cirkle Digital eSIM (Instant)', bn: 'সার্কেল ডিজিটাল ই-সিম (তাৎক্ষণিক)' },
    price: 250,
    deliveryFee: 0,
    freeBonus: { en: '10 GB Free Welcome Data + Free eSIM Migration', bn: '১০ জিবি ফ্রি ওয়েলকাম ডাটা + ফ্রি মাইগ্রেশন' },
    features: [
      '100% Digital Activation via QR Code in 2 mins',
      'Supports all modern iPhone, Samsung & Pixel devices',
      'Zero plastic, eco-friendly green SIM',
      'Instant email delivery of eSIM activation profile'
    ],
    recommended: true
  },
  {
    id: 'sim-postpaid',
    type: 'postpaid',
    title: { en: 'Cirkle Elite Postpaid SIM', bn: 'সার্কেল এলিট পোস্টপেইড সিম' },
    price: 350,
    deliveryFee: 0,
    freeBonus: { en: '৳1500 Credit Limit + 20 GB Monthly Data', bn: '১৫০০ টাকা ক্রেডিট লিমিট + ২০ জিবি ডাটা' },
    features: [
      'Zero deposit required for verified users',
      'Priority Customer Service & Care Lounge access',
      'Single consolidated monthly billing',
      'Exclusive lifestyle discounts and airport lounge benefits'
    ]
  }
];

export const LIFESTYLE_SERVICES: LifestyleService[] = [
  {
    id: 'life-bdtickets',
    title: { en: 'Bdtickets — Bus, Air, Launch & Events', bn: 'বিডিটিকেটস — বাস, বিমান, লঞ্চ ও ইভেন্ট' },
    category: 'tickets',
    provider: 'Bdtickets.com',
    logo: '🎟️',
    description: { 
      en: 'The most reliable one-stop online ticketing platform in Bangladesh. Book intercity bus, domestic flights, launch tickets, and concerts seamlessly.', 
      bn: 'বাংলাদেশের বিশ্বস্ত ওয়ান-স্টপ অনলাইন টিকেটিং প্ল্যাটফর্ম। বাস, বিমান, লঞ্চ ও ইভেন্ট টিকিট বুকিং।' 
    },
    link: 'https://bdtickets.com',
    badge: 'EXCLUSIVE 10% OFF',
    offerText: { en: 'Get 10% discount using Cirkle promo code', bn: 'সার্কেল প্রমো কোডে ১০% ছাড়' }
  },
  {
    id: 'life-chorki',
    title: { en: 'Chorki OTT Streaming Bundle', bn: 'চরকি ওটিটি স্ট্রিমিং বান্ডেল' },
    category: 'streaming',
    provider: 'Chorki',
    logo: '🎬',
    description: { 
      en: 'Watch original Bengali movies, web series, and blockbusters with special data-free streaming passes.', 
      bn: 'জনপ্রিয় বাংলা ওয়েব সিরিজ এবং সিনেমার এক্সক্লুসিভ কালেকশন।' 
    },
    link: 'https://chorki.com',
    badge: '1 MONTH FREE',
    offerText: { en: '1 Month Free with 30GB+ packs', bn: '৩০জিবি+ প্যাকে ১ মাস ফ্রি সাবস্ক্রিপশন' }
  },
  {
    id: 'life-spotify',
    title: { en: 'Spotify Premium Direct Carrier Billing', bn: 'স্পটিফাই প্রিমিয়াম মোবাইল বিলিং' },
    category: 'streaming',
    provider: 'Spotify',
    logo: '🎵',
    description: { 
      en: 'Listen ad-free to millions of songs. Pay Spotify Premium subscription directly using your Cirkle mobile balance without a credit card.', 
      bn: 'ক্রেডিট কার্ড ছাড়া সরাসরি মোবাইল ব্যালেন্স দিয়ে স্পটিফাই প্রিমিয়াম উপভোগ করুন।' 
    },
    link: 'https://spotify.com',
    badge: 'NO CARD NEEDED',
    offerText: { en: 'Daily and Monthly passes available', bn: 'দৈনিক ও মাসিক সাবস্ক্রিপশন সুবিধা' }
  },
  {
    id: 'life-axentec',
    title: { en: 'Axentec PLC Corporate Solutions', bn: 'অ্যাক্সেনটেক পিএলসি এন্টারপ্রাইজ সল্যুশন' },
    category: 'business',
    provider: 'Axentec PLC',
    logo: '🛡️',
    description: { 
      en: 'Enterprise-grade ICT solutions, corporate connectivity, cloud hosting, cyber security defense, and managed data center services.', 
      bn: 'করপোরেট কানেক্টিভিটি, ক্লাউড এবং সাইবার সিকিউরিটি সলিউশন।' 
    },
    link: 'https://axentec.com.bd',
    badge: 'ENTERPRISE',
    offerText: { en: 'Customized B2B Corporate Telecom Plans', bn: 'কাস্টমাইজড বি২বি করপোরেট সল্যুশন' }
  },
  {
    id: 'life-toffee',
    title: { en: 'Toffee Live Sports & TV', bn: 'টফি লাইভ স্পোর্টস ও টিভি' },
    category: 'streaming',
    provider: 'Toffee',
    logo: '📺',
    description: { 
      en: 'Stream live cricket matches, football tournaments, 100+ Live TV channels with ultra-low latency buffer-free stream.', 
      bn: 'লাইভ ক্রিকেট, ফুটবল ও ১০০+ টিভি চ্যানেল উপভোগ করুন।' 
    },
    link: 'https://toffeelive.com',
    badge: 'LIVE 4K',
    offerText: { en: 'Included free with all Super Deals', bn: 'সকল সুপার ডিলে ফ্রি অন্তর্ভূক্ত' }
  }
];

export const CARE_CENTERS: CareCenter[] = [
  {
    id: 'cc-1',
    name: 'Cirkle Flagship Care Gulshan',
    address: 'Uday Tower, 57 & 57A Gulshan Avenue, Dhaka 1212',
    city: 'Dhaka',
    division: 'Dhaka',
    phone: '+880 1819 100000',
    hours: '9:00 AM – 8:00 PM (Sat–Thu)',
    lat: 23.7806,
    lng: 90.4193
  },
  {
    id: 'cc-2',
    name: 'Cirkle Dhanmondi Care Lounge',
    address: 'House 43, Road 2A, Dhanmondi R/A, Dhaka 1209',
    city: 'Dhaka',
    division: 'Dhaka',
    phone: '+880 1819 100001',
    hours: '9:30 AM – 7:30 PM (Sat–Thu)',
    lat: 23.7461,
    lng: 90.3742
  },
  {
    id: 'cc-3',
    name: 'Cirkle Uttara Customer Experience Center',
    address: 'Sector 3, Jasimuddin Avenue, Uttara, Dhaka 1230',
    city: 'Dhaka',
    division: 'Dhaka',
    phone: '+880 1819 100002',
    hours: '9:00 AM – 8:00 PM (All Days)',
    lat: 23.8683,
    lng: 90.3986
  },
  {
    id: 'cc-4',
    name: 'Cirkle Agrabad Care Chittagong',
    address: 'Agrabad Commercial Area, Chittagong 4100',
    city: 'Chittagong',
    division: 'Chittagong',
    phone: '+880 1819 100003',
    hours: '9:00 AM – 7:00 PM (Sat–Thu)',
    lat: 22.3352,
    lng: 91.8153
  },
  {
    id: 'cc-5',
    name: 'Cirkle Zindabazar Care Sylhet',
    address: 'City Center, Zindabazar, Sylhet 3100',
    city: 'Sylhet',
    division: 'Sylhet',
    phone: '+880 1819 100004',
    hours: '9:30 AM – 7:00 PM (Sat–Thu)',
    lat: 24.8949,
    lng: 91.8687
  },
  {
    id: 'cc-6',
    name: 'Cirkle Rajshahi Care Center',
    address: 'Shaheb Bazar, Zero Point, Rajshahi 6000',
    city: 'Rajshahi',
    division: 'Rajshahi',
    phone: '+880 1819 100005',
    hours: '9:00 AM – 6:30 PM (Sat–Thu)',
    lat: 24.3636,
    lng: 88.6241
  }
];

export const USSD_CODES: UssdCodeItem[] = [
  { code: '*222#', purpose: { en: 'Check Main Account Balance & Validity', bn: 'মেইন ব্যালেন্স ও মেয়াদ চেক' }, category: 'balance' },
  { code: '*3#', purpose: { en: 'Check Remaining Internet Balance', bn: 'ইন্টারনেট ডাটা ব্যালেন্স চেক' }, category: 'internet' },
  { code: '*222*2#', purpose: { en: 'Check Remaining Minutes / Talk-time', bn: 'অবশিষ্ট টকটাইম ও মিনিট চেক' }, category: 'minutes' },
  { code: '*222*12#', purpose: { en: 'Check SMS Balance', bn: 'এসএমএস ব্যালেন্স চেক' }, category: 'balance' },
  { code: '*123#', purpose: { en: 'Main USSD Menu & Pack Store', bn: 'সার্কেল মেইন ইউএসএসডি মেনু' }, category: 'vas' },
  { code: '*123*007#', purpose: { en: 'Emergency Emergency Balance Loan', bn: 'জরুরি ব্যালেন্স লোন (ঝটপট)' }, category: 'emergency' },
  { code: '*123*8#', purpose: { en: 'International Roaming Activation Menu', bn: 'আন্তর্জাতিক রোমিং অ্যাক্টিভেশন' }, category: 'vas' },
  { code: '*121#', purpose: { en: 'Customer Care & Self Service Menu', bn: 'কাস্টমার কেয়ার ও সেলফ সার্ভিস' }, category: 'vas' }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'recharge',
    question: { 
      en: 'How quickly is my recharge credited after online payment?', 
      bn: 'অনলাইন পেমেন্টের কতক্ষণ পর রিচার্জ সফল হয়?' 
    },
    answer: { 
      en: 'Instant! The recharge and pack activation take effect within 3 to 10 seconds. You will receive an instant confirmation SMS with transaction ID on your mobile number.', 
      bn: 'তাৎক্ষণিক! সাধারণত ৩ থেকে ১০ সেকেন্ডের মধ্যে রিচার্জ সম্পন্ন হয় এবং আপনার মোবাইলে নিশ্চিতকরণ এসএমএস পৌঁছে যায়।' 
    }
  },
  {
    id: 'faq-2',
    category: 'sim',
    question: { 
      en: 'How can I convert my physical SIM into a Cirkle eSIM?', 
      bn: 'আমার ফিজিক্যাল সিম কীভাবে সার্কেল ই-সিমে কনভার্ট করব?' 
    },
    answer: { 
      en: 'You can migrate online via the eSIM section on this website or visit any Cirkle Care Center with your NID. Once verified, a QR code profile will be sent to your email to scan on your eSIM enabled device.', 
      bn: 'আপনি এই ওয়েবসাইটের ই-সিম সেকশন থেকে অথবা নিকটস্থ কেয়ার সেন্টারে এনআইডি ভেরিফিকেশনের মাধ্যমে ই-সিম কিউআর কোড স্ক্যান করে সক্রিয় করতে পারেন।' 
    }
  },
  {
    id: 'faq-3',
    category: 'offers',
    question: { 
      en: 'Can I gift a Super Deal pack to another Cirkle / Airtel number?', 
      bn: 'আমি কি অন্য নম্বরে কোনো সুপার ডিল প্যাক উপহার দিতে পারি?' 
    },
    answer: { 
      en: 'Yes! Simply enter the recipient’s mobile number in the Recharge field, select your desired pack, and complete the payment. The pack will be instantly activated on their number.', 
      bn: 'হ্যাঁ! রিচার্জ ফিল্ডে প্রাপকের নম্বরটি দিয়ে প্যাক নির্বাচন করে পেমেন্ট সম্পন্ন করলেই তার নম্বরে প্যাকটি সক্রিয় হয়ে যাবে।' 
    }
  },
  {
    id: 'faq-4',
    category: 'roaming',
    question: { 
      en: 'Do I need to change SIM while traveling abroad?', 
      bn: 'বিদেশে ভ্রমণের সময় কি সিম পরিবর্তন করতে হবে?' 
    },
    answer: { 
      en: 'No! With Cirkle International Roaming, you can use your same Bangladesh number in 150+ countries. Just dial *123*8# or activate a roaming pack online before your flight.', 
      bn: 'না! সার্কেল ইন্টারন্যাশনাল রোমিং এর মাধ্যমে আপনার একই নম্বর ১৫০+ দেশে ব্যবহার করতে পারবেন। ফ্লাইটের আগে *123*8# ডায়াল করুন।' 
    }
  },
  {
    id: 'faq-5',
    category: 'app',
    question: { 
      en: 'What exclusive benefits are available in the MyCirkle App?', 
      bn: 'মাইসার্কেল অ্যাপে কী কী বিশেষ সুবিধা পাওয়া যায়?' 
    },
    answer: { 
      en: 'The MyCirkle App offers personalized Super Deals, Scratch & Win rewards, Shake Shake gifts, real-time data tracking, and free reward points on every recharge.', 
      bn: 'মাইসার্কেল অ্যাপে পাবেন পার্সোনালাইজড অফার, স্ক্র্যাচ অ্যান্ড উইন, শেক শেক রিওয়ার্ড এবং প্রতিটি রিচার্জে পয়েন্ট।' 
    }
  }
];
