import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Camera,
  Check,
  CheckCircle2,
  ChevronLeft,
  Clock,
  FileText,
  Home,
  LogOut,
  MapPin,
  Plus,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  Trash2,
  Undo2,
  Upload,
  User,
  XCircle,
} from 'lucide-react';
import {
  ClothingCategory,
  ClothingSize,
  DonationItem,
  DonationStatus,
  GarmentCondition,
  UserRole,
} from '../types/wasl';
import { GARMENT_PRESETS, RACK_BANNER_URL } from '../data/initialData';
import { PressButton } from '../components/PressButton';
import { GarmentImage } from '../components/GarmentImage';
import { WaslLogo } from '../components/WaslLogo';
import {
  KidsCategoryIcon,
  MenCategoryIcon,
  WomenCategoryIcon,
} from '../components/WaslArtwork';
import { AppRole, AppShell } from '../components/AppShell';

export type DonorPageId =
  | 'login'
  | 'signup'
  | 'home'
  | 'category'
  | 'add'
  | 'mydonations'
  | 'track'
  | 'profile'
  | 'personal';

interface DonorPagesProps {
  donations: DonationItem[];
  onSelectRole: (role: AppRole) => void;
  onResetDemo: () => void;
  onAddDonation: (
    payload: Omit<DonationItem, 'id' | 'status' | 'createdAt'>
  ) => Promise<DonationItem>;
  onRegisterUser: (payload: {
    name: string;
    city: string;
    phone?: string;
    email?: string;
    role: UserRole;
  }) => Promise<void>;
}

const CATEGORIES = Object.values(ClothingCategory);
const SIZES = Object.values(ClothingSize);
const CONDITIONS = Object.values(GarmentCondition);

export const DonorPages: React.FC<DonorPagesProps> = ({
  donations,
  onSelectRole,
  onResetDemo,
  onAddDonation,
  onRegisterUser,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [page, setPage] = useState<DonorPageId>('login');
  const [donorName, setDonorName] = useState('Sarah Ahmed');
  const [city, setCity] = useState('Riyadh');
  const [email, setEmail] = useState('sarah@wasl.org');
  const [phone, setPhone] = useState('0551234567');
  const [password, setPassword] = useState('••••••••');
  const [forgotNotice, setForgotNotice] = useState(false);

  // Add Clothes form state
  const [pickupAddress, setPickupAddress] = useState('Al Yasmin District');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ClothingCategory>(
    ClothingCategory.WOMEN
  );
  const [size, setSize] = useState<ClothingSize>(ClothingSize.M);
  const [condition, setCondition] = useState<GarmentCondition>(
    GarmentCondition.LIKE_NEW
  );
  const [description, setDescription] = useState('');
  const [gallery, setGallery] = useState<string[]>([GARMENT_PRESETS[0].url]);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Browse & Track state
  const [browseCategory, setBrowseCategory] = useState<ClothingCategory>(
    ClothingCategory.WOMEN
  );
  const [myFilter, setMyFilter] = useState<'All' | DonationStatus>('All');
  const [selectedTrackId, setSelectedTrackId] = useState<string>(
    donations[0]?.id || ''
  );

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          const dataUrl = reader.result;
          setGallery((prev) =>
            prev.includes(dataUrl) ? prev : [dataUrl, ...prev].slice(0, 4)
          );
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleTogglePreset = (url: string, label: string) => {
    setGallery((prev) => {
      if (prev.includes(url)) {
        return prev.length > 1 ? prev.filter((item) => item !== url) : prev;
      }
      return [url, ...prev].slice(0, 4);
    });
    if (!title.trim()) setTitle(label);
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onRegisterUser({
      name: donorName.trim() || 'Sarah Ahmed',
      city: city.trim() || 'Riyadh',
      phone: phone.trim(),
      email: email.trim(),
      role: UserRole.DONOR,
    });
    setPage('home');
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setFormError('Please enter the clothing type before adding.');
      return;
    }
    setFormError('');
    setIsSubmitting(true);
    try {
      const created = await onAddDonation({
        donorName: donorName.trim() || 'Sarah Ahmed',
        city: city.trim() || 'Riyadh',
        pickupAddress: pickupAddress.trim() || 'To be coordinated by phone',
        title: title.trim(),
        category,
        size,
        condition,
        description:
          description.trim() ||
          'Clean garment in great condition, ready for review.',
        imageUrl: gallery[0],
        images: gallery,
      });
      setSelectedTrackId(created.id);
      setTitle('');
      setDescription('');
      setPage('track');
    } catch {
      setFormError('Unable to submit donation right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const trackedDonation =
    donations.find((d) => d.id === selectedTrackId) || donations[0];

  const filteredDonations = donations.filter((d) =>
    myFilter === 'All' ? true : d.status === myFilter
  );

  const categoryDonations = donations.filter(
    (d) => d.category === browseCategory
  );

  const getTrackStepIndex = (status: DonationStatus) => {
    if (status === DonationStatus.PENDING) return 1;
    if (status === DonationStatus.APPROVED) return 3;
    return 1;
  };

  const renderStatusPill = (status: DonationStatus) => {
    if (status === DonationStatus.APPROVED) {
      return (
        <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-[11px] font-medium bg-[#96C29A] text-[#17241D]">
          acceptable
        </span>
      );
    }
    if (status === DonationStatus.REJECTED) {
      return (
        <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-[11px] font-medium bg-[#E26D5C] text-white">
          rejected
        </span>
      );
    }
    return (
      <span className="inline-flex items-center justify-center px-3 py-1 rounded-full text-[11px] font-medium bg-[#EBB89D] text-[#17241D]">
        under review
      </span>
    );
  };

  const showBottomNav = page !== 'login' && page !== 'signup';

  const bottomNav = showBottomNav ? (
    <nav
      aria-label="Doner navigation"
      className="h-16 bg-[#A4B7A7] text-white px-3 flex items-center justify-around"
    >
      <button
        type="button"
        onClick={() => setPage('home')}
        className={`wasl-pressable flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg cursor-pointer ${
          page === 'home' || page === 'category'
            ? 'text-[#17241D] font-bold'
            : 'text-white'
        }`}
      >
        <Home className="w-5 h-5" />
        <span className="text-[11px]">Home</span>
      </button>

      <button
        type="button"
        onClick={() => setPage('track')}
        className={`wasl-pressable flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg cursor-pointer ${
          page === 'track' ? 'text-[#17241D] font-bold' : 'text-white'
        }`}
      >
        <Undo2 className="w-5 h-5" />
        <span className="text-[11px]">Track</span>
      </button>

      <div className="flex flex-col items-center -mt-6">
        <button
          type="button"
          onClick={() => setPage('add')}
          aria-label="Add Clothes"
          className="wasl-pressable w-13 h-13 rounded-full bg-[#2E5D44] border-3 border-white text-white flex items-center justify-center shadow-md cursor-pointer"
        >
          <Plus className="w-6 h-6" />
        </button>
        <span className="text-[11px] text-white mt-0.5 font-medium">Add</span>
      </div>

      <button
        type="button"
        onClick={() => setPage('mydonations')}
        className={`wasl-pressable flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg cursor-pointer ${
          page === 'mydonations' ? 'text-[#17241D] font-bold' : 'text-white'
        }`}
      >
        <ShoppingCart className="w-5 h-5" />
        <span className="text-[11px]">Cart</span>
      </button>

      <button
        type="button"
        onClick={() => setPage('profile')}
        className={`wasl-pressable flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg cursor-pointer ${
          page === 'profile' || page === 'personal'
            ? 'text-[#17241D] font-bold'
            : 'text-white'
        }`}
      >
        <User className="w-5 h-5" />
        <span className="text-[11px]">Profile</span>
      </button>
    </nav>
  ) : null;

  const pageHeaderConfig: Record<
    DonorPageId,
    { title?: string; back?: () => void }
  > = {
    login: {},
    signup: {},
    home: {},
    category: {
      title: browseCategory,
      back: () => setPage('home'),
    },
    add: {
      title: 'Add Clothes',
      back: () => setPage('home'),
    },
    mydonations: {
      title: 'my donations',
      back: () => setPage('home'),
    },
    track: {
      title: 'Track',
      back: () => setPage('mydonations'),
    },
    profile: {
      title: 'Profile',
      back: () => setPage('home'),
    },
    personal: {
      title: 'Personal Information',
      back: () => setPage('profile'),
    },
  };

  return (
    <AppShell
      activeRole="donor"
      onSelectRole={onSelectRole}
      onResetDemo={onResetDemo}
      pageTitle={pageHeaderConfig[page].title}
      onBack={pageHeaderConfig[page].back}
      bottomNav={bottomNav}
    >
      {/* PAGE: LOGIN */}
      {page === 'login' && (
        <div className="flex-1 bg-[#BDC9BD] p-6 sm:p-9 flex flex-col justify-between text-[#17241D] wasl-pop-in">
          <div className="flex justify-center pt-3">
            <WaslLogo className="w-24 h-16" showText textSize="md" />
          </div>

          <div className="max-w-xs w-full mx-auto space-y-5 my-auto">
            <div className="text-center space-y-1.5">
              <h1
                className="text-2xl font-bold text-[#2E5D44]"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Welcome to wasl
              </h1>
              <p className="text-sm text-[#17241D]">Login</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs text-[#2E5D44] mb-1 pl-2">
                  Username
                </label>
                <input
                  type="text"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-full bg-transparent border border-[#C9A489] text-sm text-[#17241D] focus:outline-none focus:bg-white/40 focus:border-[#2E5D44]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#2E5D44] mb-1 pl-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-full bg-transparent border border-[#C9A489] text-sm text-[#17241D] focus:outline-none focus:bg-white/40 focus:border-[#2E5D44]"
                />
                <div className="mt-1 pl-2">
                  <button
                    type="button"
                    onClick={() => setForgotNotice(true)}
                    className="text-[11px] text-[#2E4234] hover:underline cursor-pointer"
                  >
                    forgot password ?
                  </button>
                </div>
                {forgotNotice && (
                  <p className="text-xs bg-white/75 rounded-lg px-3 py-2 mt-2">
                    Reset link sent to {email}.
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-3 pt-2 text-center">
              <PressButton
                variant="primary"
                className="w-36 mx-auto py-2 rounded-full text-sm font-semibold"
                onClick={() => setPage('home')}
              >
                Login
              </PressButton>

              <div>
                <button
                  type="button"
                  onClick={() => setPage('signup')}
                  className="text-xs text-[#2E4234] hover:underline cursor-pointer"
                >
                  sign up
                </button>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onSelectRole('welcome')}
              aria-label="Back to role selection"
              className="wasl-pressable w-9 h-9 rounded-full border border-[#C9A489] text-[#C9A489] hover:bg-white/30 flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* PAGE: SIGN UP */}
      {page === 'signup' && (
        <form
          onSubmit={handleSignupSubmit}
          className="flex-1 bg-[#BDC9BD] p-6 sm:p-8 flex flex-col justify-between text-[#17241D] wasl-pop-in"
        >
          <div className="flex justify-center pb-2">
            <WaslLogo className="w-20 h-14" showText />
          </div>

          <div className="max-w-xs w-full mx-auto space-y-2.5 my-auto">
            <div>
              <label className="block text-[11px] text-[#2E5D44] mb-0.5 pl-2">
                Full name
              </label>
              <input
                type="text"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                className="w-full px-4 py-2 rounded-full bg-transparent border border-[#C9A489] text-sm focus:outline-none focus:bg-white/40"
              />
            </div>

            <div>
              <label className="block text-[11px] text-[#2E5D44] mb-0.5 pl-2">
                The City
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-4 py-2 rounded-full bg-transparent border border-[#C9A489] text-sm focus:outline-none focus:bg-white/40"
              />
            </div>

            <div>
              <label className="block text-[11px] text-[#2E5D44] mb-0.5 pl-2">
                email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 rounded-full bg-transparent border border-[#C9A489] text-sm focus:outline-none focus:bg-white/40"
              />
            </div>

            <div>
              <label className="block text-[11px] text-[#2E5D44] mb-0.5 pl-2">
                Mobile Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2 rounded-full bg-transparent border border-[#C9A489] text-sm font-mono focus:outline-none focus:bg-white/40"
              />
            </div>

            <div>
              <label className="block text-[11px] text-[#2E5D44] mb-0.5 pl-2">
                Password
              </label>
              <input
                type="password"
                defaultValue="••••••"
                className="w-full px-4 py-2 rounded-full bg-transparent border border-[#C9A489] text-sm focus:outline-none focus:bg-white/40"
              />
            </div>

            <div>
              <label className="block text-[11px] text-[#2E5D44] mb-0.5 pl-2">
                Confirm password
              </label>
              <input
                type="password"
                defaultValue="••••••"
                className="w-full px-4 py-2 rounded-full bg-transparent border border-[#C9A489] text-sm focus:outline-none focus:bg-white/40"
              />
            </div>

            <div className="pt-2 text-center">
              <PressButton
                type="submit"
                variant="primary"
                className="w-40 mx-auto py-2.5 rounded-full text-sm font-semibold"
              >
                Sign up
              </PressButton>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setPage('login')}
              aria-label="Back to login"
              className="wasl-pressable w-9 h-9 rounded-full border border-[#C9A489] text-[#C9A489] hover:bg-white/30 flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}

      {/* PAGE: DONOR HOME */}
      {page === 'home' && (
        <div className="flex-1 p-5 space-y-5 bg-white wasl-pop-in">
          <div className="flex items-center justify-between">
            <WaslLogo className="w-16 h-11" showText />

            <button
              type="button"
              onClick={() => setPage('mydonations')}
              aria-label="Notifications & donations"
              className="wasl-pressable w-9 h-9 rounded-full flex items-center justify-center text-[#E25D44] hover:bg-[#FFF4F1] cursor-pointer"
            >
              <Bell className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage('login')}
              aria-label="Back"
              className="wasl-pressable p-1 text-[#17241D] cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#55665C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                readOnly
                onClick={() => setPage('mydonations')}
                placeholder="Search donations..."
                className="w-full pl-9 pr-4 py-1.5 rounded-full border border-[#7D9181] bg-white text-sm cursor-pointer"
              />
            </div>

            <button
              type="button"
              onClick={() => setPage('mydonations')}
              aria-label="Filter"
              className="wasl-pressable p-1.5 text-[#17241D] cursor-pointer"
            >
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>

          {/* Rounded Clothing Rack Banner */}
          <button
            type="button"
            onClick={() => setPage('add')}
            className="wasl-card-press w-full rounded-[28px] overflow-hidden h-44 sm:h-48 relative block cursor-pointer"
          >
            <img
              src={RACK_BANNER_URL}
              alt="Wasl clothing rack"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </button>

          {/* 3 Illustrated Category Cards (Men, Women, Kids) */}
          <div className="grid grid-cols-3 gap-3 pt-1">
            {[
              {
                label: 'Men',
                cat: ClothingCategory.MEN,
                Icon: MenCategoryIcon,
              },
              {
                label: 'Women',
                cat: ClothingCategory.WOMEN,
                Icon: WomenCategoryIcon,
              },
              {
                label: 'Kids',
                cat: ClothingCategory.KIDS,
                Icon: KidsCategoryIcon,
              },
            ].map(({ label, cat, Icon }) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setBrowseCategory(cat);
                  setPage('category');
                }}
                className="wasl-card-press py-5 px-2 rounded-xl border border-[#E5B8A3] bg-[#FDF7F4] hover:bg-[#FAECE5] flex flex-col items-center justify-between gap-4 cursor-pointer"
              >
                <Icon className="w-16 h-16" />
                <span className="text-xs font-medium text-[#17241D]">
                  {label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* PAGE: CATEGORY VIEW (Women / Men / Kids) */}
      {page === 'category' && (
        <div className="flex-1 p-5 space-y-4 bg-white wasl-pop-in">
          <div className="grid grid-cols-2 gap-4">
            {categoryDonations.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedTrackId(item.id);
                  setPage('track');
                }}
                className="wasl-card-press text-left cursor-pointer space-y-1.5"
              >
                <div className="aspect-[3/4] rounded-md border border-[#7D9181] overflow-hidden bg-white">
                  <GarmentImage
                    src={item.imageUrl}
                    alt={item.title}
                    category={item.category}
                  />
                </div>
                <div className="text-xs font-medium text-[#17241D] truncate">
                  {item.title}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* PAGE: ADD CLOTHES */}
      {page === 'add' && (
        <form
          onSubmit={handleAddSubmit}
          className="flex-1 p-5 space-y-4 bg-white wasl-pop-in"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFilesChange}
            className="hidden"
          />

          {/* Large Warm-Tan Upload Dropzone */}
          <div
            onClick={() => fileInputRef.current?.click()}
            className="rounded-2xl border border-[#C9A489] bg-white p-5 flex flex-col items-center justify-center text-center gap-1.5 cursor-pointer hover:bg-[#FAF7F5]"
          >
            <Camera className="w-12 h-12 text-[#8C8C8C]" strokeWidth={1.3} />
            <div className="text-sm font-medium text-[#D95525]">
              Upload Photos
            </div>
            <div className="text-[11px] text-[#C9A489]">
              You can upload multiple images ({gallery.length}/4 selected)
            </div>
          </div>

          {/* Selected Thumbnails & Quick Presets */}
          <div className="space-y-2">
            <div className="grid grid-cols-4 gap-2">
              {gallery.map((src, idx) => (
                <div
                  key={`${src.slice(0, 32)}-${idx}`}
                  className="aspect-square rounded-xl overflow-hidden border border-[#C9A489] bg-[#EEF3EF] relative"
                >
                  <GarmentImage
                    src={src}
                    alt={`Photo ${idx + 1}`}
                    category={category}
                  />
                  {gallery.length > 1 && (
                    <button
                      type="button"
                      aria-label="Remove photo"
                      onClick={(e) => {
                        e.stopPropagation();
                        setGallery((prev) => prev.filter((_, i) => i !== idx));
                      }}
                      className="wasl-pressable absolute top-1 right-1 w-6 h-6 rounded-full bg-white/90 text-[#C44D2B] flex items-center justify-center shadow cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="wasl-pressable inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-[#C9A489] text-[11px] text-[#2E5D44] cursor-pointer"
              >
                <Upload className="w-3 h-3" />
                <span>Device</span>
              </button>
              {GARMENT_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handleTogglePreset(preset.url, preset.label)}
                  className={`wasl-pressable px-2.5 py-1 rounded-full text-[11px] border cursor-pointer ${
                    gallery.includes(preset.url)
                      ? 'bg-[#2E5D44] text-white border-[#2E5D44]'
                      : 'bg-[#FAF7F5] text-[#55665C] border-[#D5E0D8]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs text-[#9E6848] mb-1 pl-2">
              Clothing type
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Winter wool sweater..."
              className="w-full px-4 py-2.5 rounded-full border border-[#C9A489] text-sm focus:outline-none focus:border-[#2E5D44]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#9E6848] mb-1 pl-2">
                Category
              </label>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as ClothingCategory)
                }
                className="w-full px-4 py-2.5 rounded-full border border-[#C9A489] text-sm bg-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-[#9E6848] mb-1 pl-2">
                Size
              </label>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as ClothingSize)}
                className="w-full px-4 py-2.5 rounded-full border border-[#C9A489] text-sm bg-white font-mono"
              >
                {SIZES.map((sz) => (
                  <option key={sz} value={sz}>
                    {sz}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#9E6848] mb-1 pl-2">
                Condition
              </label>
              <select
                value={condition}
                onChange={(e) =>
                  setCondition(e.target.value as GarmentCondition)
                }
                className="w-full px-4 py-2 rounded-full border border-[#C9A489] text-xs bg-white"
              >
                {CONDITIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-[#9E6848] mb-1 pl-2">
                Pickup Location
              </label>
              <div className="relative">
                <MapPin className="w-3.5 h-3.5 text-[#9E6848] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={pickupAddress}
                  onChange={(e) => setPickupAddress(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 rounded-full border border-[#C9A489] text-xs"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs text-[#9E6848] mb-1 pl-2">
              Additional description (optional)
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 rounded-2xl border border-[#C9A489] text-sm resize-none focus:outline-none focus:border-[#2E5D44]"
            />
          </div>

          {formError && (
            <p className="text-xs font-medium text-[#C44D2B] pl-2">
              {formError}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="wasl-pressable w-full py-3 rounded-lg bg-[#7A9A7F] hover:bg-[#2E5D44] text-white text-base font-medium cursor-pointer"
          >
            {isSubmitting ? 'Adding...' : 'Add'}
          </button>
        </form>
      )}

      {/* PAGE: MY DONATIONS */}
      {page === 'mydonations' && (
        <div className="flex-1 p-5 space-y-4 bg-white wasl-pop-in">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {[
              { label: 'acceptable', val: DonationStatus.APPROVED },
              { label: 'under review', val: DonationStatus.PENDING },
              { label: 'rejected', val: DonationStatus.REJECTED },
            ].map((tab) => {
              const active = myFilter === tab.val;
              return (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() =>
                    setMyFilter(active ? 'All' : tab.val)
                  }
                  className={`wasl-pressable px-4 py-1.5 rounded-full text-xs border cursor-pointer ${
                    active
                      ? 'bg-[#2E5D44] text-white border-[#2E5D44]'
                      : 'bg-white text-[#17241D] border-[#7D9181]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            {filteredDonations.length === 0 ? (
              <div className="text-center py-12 text-sm text-[#55665C]">
                No donations in this filter.
              </div>
            ) : (
              filteredDonations.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedTrackId(item.id);
                    setPage('track');
                  }}
                  className="wasl-card-press w-full p-3 rounded-xl border border-[#7D9181] bg-white flex items-center justify-between gap-3 cursor-pointer text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-16 h-20 rounded-md overflow-hidden border border-[#D5E0D8] shrink-0 bg-[#EEF3EF]">
                      <GarmentImage
                        src={item.imageUrl}
                        alt={item.title}
                        category={item.category}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#17241D] truncate">
                        {item.title}
                      </div>
                      <div className="text-xs text-[#55665C] mt-0.5">
                        {item.category} · {item.size}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end justify-between self-stretch shrink-0">
                    <ArrowRight className="w-4 h-4 text-[#17241D]" />
                    {renderStatusPill(item.status)}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}

      {/* PAGE: TRACK DONATION */}
      {page === 'track' && trackedDonation && (
        <div className="flex-1 p-5 flex flex-col justify-between bg-white wasl-pop-in">
          <div className="rounded-xl border border-[#8A9A8E] p-6 sm:p-8 flex-1 flex flex-col justify-center relative">
            {trackedDonation.status === DonationStatus.REJECTED ? (
              <div className="text-center space-y-2 text-[#C44D2B]">
                <XCircle className="w-10 h-10 mx-auto" />
                <div className="font-bold text-base">Donation Rejected</div>
                <p className="text-xs text-[#55665C]">
                  {trackedDonation.adminNote ||
                    'This item could not be approved during review.'}
                </p>
              </div>
            ) : (
              <ol className="space-y-8 relative">
                {/* Vertical connector line */}
                <span
                  aria-hidden="true"
                  className="absolute left-5 top-5 bottom-5 w-0.5 bg-[#2E5D44]/60"
                />
                {[
                  { label: 'Request received', icon: FileText },
                  { label: 'Under review', icon: Clock },
                  { label: 'Approved', icon: Check },
                  { label: 'Donation successful', icon: CheckCircle2 },
                ].map((step, idx) => {
                  const activeIdx = getTrackStepIndex(trackedDonation.status);
                  const done = idx <= activeIdx;
                  const Icon = step.icon;
                  return (
                    <li
                      key={step.label}
                      className="flex items-center gap-5 relative z-10"
                    >
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                          done
                            ? 'bg-[#2E5D44] text-white'
                            : 'bg-white border border-[#8A9A8E] text-[#8A9A8E]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div
                          className={`text-sm ${
                            done
                              ? 'font-semibold text-[#17241D]'
                              : 'text-[#55665C]'
                          }`}
                        >
                          {step.label}
                        </div>
                        {idx === 2 && trackedDonation.adminNote && (
                          <div className="text-[11px] text-[#2E5D44]">
                            {trackedDonation.adminNote}
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </div>
      )}

      {/* PAGE: PROFILE */}
      {page === 'profile' && (
        <div className="flex-1 p-6 space-y-6 bg-white relative overflow-hidden wasl-pop-in">
          {/* Soft Peach Ambient Circles matching Figma Profile */}
          <div
            aria-hidden="true"
            className="w-36 h-36 rounded-full bg-[#F7E4DA]/75 absolute -top-6 -right-10 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="w-28 h-28 rounded-full bg-[#F7E4DA]/75 absolute top-28 -left-10 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="w-32 h-32 rounded-full bg-[#F7E4DA]/75 absolute top-52 -right-8 pointer-events-none"
          />

          <div className="relative z-10 flex flex-col items-center text-center pt-2 space-y-2">
            <div className="w-22 h-22 rounded-full bg-[#FCE7D9] border border-[#C9A489] flex items-center justify-center text-2xl font-bold text-[#2E5D44]">
              {donorName.charAt(0)}
            </div>
            <h2 className="text-sm font-semibold text-[#17241D]">
              {donorName}
            </h2>
          </div>

          <div className="relative z-10 divide-y divide-[#C9A489]/60 border-t border-b border-[#C9A489]/60 max-w-sm mx-auto">
            <button
              type="button"
              onClick={() => setPage('personal')}
              className="wasl-pressable w-full py-4 px-2 flex items-center justify-between text-sm text-[#17241D] cursor-pointer"
            >
              <span className="flex items-center gap-3">
                <User className="w-4 h-4 text-[#55665C]" />
                <span>Personal Information</span>
              </span>
              <span className="w-6 h-6 rounded-full border border-[#17241D]/60 flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPage('mydonations')}
              className="wasl-pressable w-full py-4 px-2 flex items-center justify-between text-sm text-[#17241D] cursor-pointer"
            >
              <span className="flex items-center gap-3">
                <ShoppingCart className="w-4 h-4 text-[#55665C]" />
                <span>My Donations</span>
              </span>
              <span className="w-6 h-6 rounded-full border border-[#17241D]/60 flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPage('login')}
              className="wasl-pressable w-full py-4 px-2 flex items-center justify-between text-sm text-[#17241D] cursor-pointer"
            >
              <span className="flex items-center gap-3">
                <LogOut className="w-4 h-4 text-[#55665C]" />
                <span>Log out</span>
              </span>
              <span className="w-6 h-6 rounded-full border border-[#17241D]/60 flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
        </div>
      )}

      {/* PAGE: PERSONAL INFORMATION */}
      {page === 'personal' && (
        <div className="flex-1 p-6 space-y-4 bg-white wasl-pop-in">
          <div className="max-w-sm mx-auto space-y-4">
            <div>
              <label className="block text-xs text-[#55665C] mb-1 pl-2">
                Full name
              </label>
              <input
                type="text"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-full border border-[#C9A489] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs text-[#55665C] mb-1 pl-2">
                City
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-4 py-2.5 rounded-full border border-[#C9A489] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs text-[#55665C] mb-1 pl-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-full border border-[#C9A489] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs text-[#55665C] mb-1 pl-2">
                Mobile Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 rounded-full border border-[#C9A489] text-sm font-mono"
              />
            </div>

            <PressButton
              variant="primary"
              className="w-full py-2.5 rounded-full text-sm font-semibold"
              onClick={() => setPage('profile')}
            >
              Save Changes
            </PressButton>
          </div>
        </div>
      )}
    </AppShell>
  );
};
