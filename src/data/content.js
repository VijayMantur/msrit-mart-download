import appLaunchImg from '../assets/screenshots/app-launch.png'
import categoriesImg from '../assets/screenshots/categories.jpg'
import homeImg from '../assets/screenshots/home.jpg'
import sellItemImg from '../assets/screenshots/sell-item.jpg'
import studentProfileImg from '../assets/screenshots/student-profile.jpg'

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'features', label: 'Features', href: '#features' },
  { id: 'preview', label: 'App Preview', href: '#preview' },
  { id: 'how-to-install', label: 'How to Install', href: '#how-to-install' },
]

export const FEATURES = [
  {
    id: 'buy-sell',
    icon: 'ShoppingBag',
    title: 'Buy and Sell Products',
    description:
      'List textbooks, lab coats, calculators, electronics, or dorm essentials in moments and discover affordable items right on campus.',
    tag: 'Campus Listings',
  },
  {
    id: 'categories',
    icon: 'LayoutGrid',
    title: 'Browse Categories',
    description:
      'Explore neatly organized categories tailored to student life—from engineering textbooks and gadgets to hostel gear and cycles.',
    tag: 'Fast Discovery',
  },
  {
    id: 'messaging',
    icon: 'MessageCircle',
    title: 'Direct Campus Messaging',
    description:
      'Message buyers and sellers directly inside the app to check item condition, clarify details, and coordinate safe on-campus handoffs.',
    tag: 'In-App Chat',
  },
  {
    id: 'verified',
    icon: 'ShieldCheck',
    title: 'Verified MSRIT Students',
    description:
      'Access is exclusively gated to verified @msrit.edu accounts, ensuring every listing and conversation stays within the Ramaiah community.',
    tag: '@msrit.edu Only',
  },
  {
    id: 'favourites',
    icon: 'Heart',
    title: 'Save Favourite Products',
    description:
      'Bookmark interesting listings to your personal saved list so you can compare options and return when you are ready to buy.',
    tag: 'Saved Wishlist',
  },
  {
    id: 'contact',
    icon: 'PhoneCall',
    title: 'Seller Contact Options',
    description:
      'Reach sellers the way that works best for you—start an in-app thread or view seller-approved campus contact options on each listing.',
    tag: 'Flexible Reach',
  },
]

export const APP_SCREENS = [
  {
    id: 'home-screen',
    title: 'Home Screen',
    subtitle: 'Campus feed, search & recently listed items',
    description:
      'Browse recently listed items across MSRIT Campus, Mathikere, filter by category shortcuts, and search books, cycles, drafters, or hostel gear.',
    imageSrc: homeImg,
    width: 491,
    height: 1024,
    frameBg: 'bg-white',
    alt: 'MSRIT Mart Android Home Screen showing campus exclusive banner, category icons, and recently listed products',
  },
  {
    id: 'categories',
    title: 'Browse Categories',
    subtitle: 'Organized campus sections',
    description:
      'Explore dedicated categories including Books and Study Materials, Electronics, Calculators, Cycles, Furniture, Hostel Essentials, and Other Items.',
    imageSrc: categoriesImg,
    width: 492,
    height: 1024,
    frameBg: 'bg-white',
    alt: 'MSRIT Mart Android Browse Categories screen listing Books and Study Materials, Electronics, Calculators, Cycles, Furniture, and Hostel Essentials',
  },
  {
    id: 'sell-item',
    title: 'Sell an Item',
    subtitle: 'List products with photos & campus pickup',
    description:
      'Upload up to 5 product photos from camera or gallery, set category, condition, price in INR, and choose a campus pickup spot.',
    imageSrc: sellItemImg,
    width: 492,
    height: 1024,
    frameBg: 'bg-white',
    alt: 'MSRIT Mart Android Sell an Item screen with photo upload options, category, condition, price, and campus pickup location fields',
  },
  {
    id: 'student-profile',
    title: 'Student Profile',
    subtitle: '@msrit.edu verification & account hub',
    description:
      'View your Verified MSRIT Student badge alongside quick access to Campus Messages, My Listings, Saved Items, and verification status.',
    imageSrc: studentProfileImg,
    width: 494,
    height: 1024,
    frameBg: 'bg-white',
    alt: 'MSRIT Mart Android Student Profile screen displaying Verified MSRIT Student badge, Campus Messages, My Listings, and Saved Items',
  },
  {
    id: 'app-launch',
    title: 'App Launch',
    subtitle: 'Android launch & splash view',
    description:
      'Lightweight Flutter-powered Android application designed for fast startup and smooth everyday campus browsing.',
    imageSrc: appLaunchImg,
    width: 742,
    height: 1024,
    frameBg: 'bg-black',
    alt: 'MSRIT Mart Android app launch splash screen',
  },
]

export const INSTALL_STEPS = [
  {
    step: '01',
    icon: 'Download',
    title: 'Download the APK.',
    description:
      'Tap any Download button to open the Google Drive download flow for MSRIT_MART.apk, and confirm "Download anyway" if Google Drive shows a large-file warning.',
  },
  {
    step: '02',
    icon: 'FileDown',
    title: 'Open the downloaded APK.',
    description:
      'Locate the downloaded MSRIT_MART.apk file in your browser downloads or Android Files app and tap it to begin setup.',
  },
  {
    step: '03',
    icon: 'ShieldAlert',
    title: 'Allow installation from this source if Android requests it.',
    description:
      'If Android prompts for permission, open Settings and enable "Allow from this source" for your browser or file manager.',
  },
  {
    step: '04',
    icon: 'Smartphone',
    title: 'Install MSRIT Mart.',
    description:
      'Confirm by tapping Install and wait a few moments while Android sets up MSRIT Mart on your device.',
  },
  {
    step: '05',
    icon: 'Mail',
    title: 'Register using your @msrit.edu email.',
    description:
      'Launch MSRIT Mart and create your student account using your official Ramaiah Institute of Technology @msrit.edu email.',
  },
  {
    step: '06',
    icon: 'BadgeCheck',
    title: 'Verify your college email and start using the application.',
    description:
      'Confirm the verification link sent to your college inbox, then browse, message peers, and buy or sell on campus.',
  },
]
