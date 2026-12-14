import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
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
  Truck,
  Undo2,
  User,
} from 'lucide-react';
import {
  BeneficiaryRequest,
  ClothingCategory,
  ClothingSize,
  DonationItem,
  DonationStatus,
  OrderStatus,
  UserRole,
} from '../types/wasl';
import { RACK_BANNER_URL } from '../data/initialData';
import { PressButton } from '../components/PressButton';
import { GarmentImage } from '../components/GarmentImage';
import { WaslLogo } from '../components/WaslLogo';
import {
  KidsCategoryIcon,
  MenCategoryIcon,
  WomenCategoryIcon,
} from '../components/WaslArtwork';
import { AppRole, AppShell } from '../components/AppShell';

export type BeneficiaryPageId =
  | 'login'
  | 'signup'
  | 'home'
  | 'catalog'
  | 'filter'
  | 'detail'
  | 'confirm'
  | 'track'
  | 'profile'
  | 'personal';

interface BeneficiaryPagesProps {
  donations: DonationItem[];
  requests: BeneficiaryRequest[];
  onSelectRole: (role: AppRole) => void;
  onResetDemo: () => void;
  onSubmitRequest: (
    payload: Omit<BeneficiaryRequest, 'id' | 'status' | 'createdAt'>
  ) => Promise<BeneficiaryRequest>;
  onRegisterUser: (payload: {
    name: string;
    city: string;
    phone?: string;
    email?: string;
    role: UserRole;
  }) => Promise<void>;
}

const FILTER_SIZES: ('All' | ClothingSize)[] = [
  ClothingSize.XS,
  ClothingSize.S,
  ClothingSize.M,
  ClothingSize.L,
  ClothingSize.XL,
];

export const BeneficiaryPages: React.FC<BeneficiaryPagesProps> = ({
  donations,
  requests,
  onSelectRole,
  onResetDemo,
  onSubmitRequest,
  onRegisterUser,
}) => {
  const [page, setPage] = useState<BeneficiaryPageId>('login');
  const [beneficiaryName, setBeneficiaryName] = useState('Norah mohmed');
  const [city, setCity] = useState('Riyadh');
  const [address, setAddress] = useState('Al Suwaidi District');
  const [email, setEmail] = useState('norah@wasl.org');
  const [phone, setPhone] = useState('0554128930');

  const [selectedCategory, setSelectedCategory] = useState<
    'All' | ClothingCategory
  >('All');
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<
    'All' | ClothingSize
  >('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const approvedItems = useMemo(
    () => donations.filter((d) => d.status === DonationStatus.APPROVED),
    [donations]
  );

  const [activeItem, setActiveItem] = useState<DonationItem | null>(
    approvedItems[0] || null
  );
  const [latestRequest, setLatestRequest] = useState<BeneficiaryRequest | null>(
    requests[0] || null
  );

  const filteredItems = useMemo(() => {
    return approvedItems.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory)
        return false;
      if (selectedSizeFilter !== 'All' && item.size !== selectedSizeFilter)
        return false;
      if (
        searchQuery.trim() &&
        !item.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) &&
        !item.city.toLowerCase().includes(searchQuery.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [approvedItems, selectedCategory, selectedSizeFilter, searchQuery]);

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onRegisterUser({
      name: beneficiaryName.trim() || 'Norah mohmed',
      city: city.trim() || 'Riyadh',
      phone: phone.trim(),
      email: email.trim(),
      role: UserRole.BENEFICIARY,
    });
    setPage('home');
  };

  const handleOpenItem = (item: DonationItem) => {
    setActiveItem(item);
    setPage('detail');
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    const target = activeItem || approvedItems[0];
    setIsSubmitting(true);
    try {
      const created = await onSubmitRequest({
        beneficiaryName: beneficiaryName.trim() || 'Norah mohmed',
        city: city.trim() || 'Riyadh',
        address: address.trim(),
        phone: phone.trim() || '0550000000',
        category: target?.category || ClothingCategory.WOMEN,
        size: target?.size || ClothingSize.M,
        itemId: target?.id,
        itemTitle: target?.title || 'Clothing Item',
        notes: notes.trim(),
      });
      setLatestRequest(created);
      setNotes('');
      setPage('confirm');
    } finally {
      setIsSubmitting(false);
    }
  };

  const trackedOrder =
    requests.find((r) => r.id === latestRequest?.id) || requests[0];

  const getOrderStepIndex = (status: OrderStatus) => {
    if (status === OrderStatus.RECEIVED) return 0;
    if (status === OrderStatus.UNDER_REVIEW) return 1;
    if (status === OrderStatus.APPROVED) return 2;
    return 3;
  };

  const showBottomNav =
    page === 'home' || page === 'catalog' || page === 'profile' || page === 'personal';

  const bottomNav = showBottomNav ? (
    <nav
      aria-label="Shoping navigation"
      className="h-16 bg-[#A4B7A7] text-white px-3 flex items-center justify-around"
    >
      <button
        type="button"
        onClick={() => setPage('home')}
        className={`wasl-pressable flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg cursor-pointer ${
          page === 'home' ? 'text-[#17241D] font-bold' : 'text-white'
        }`}
      >
        <Home className="w-5 h-5" />
        <span className="text-[11px]">Home</span>
      </button>

      <button
        type="button"
        onClick={() => setPage('track')}
        className="wasl-pressable flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg cursor-pointer text-white"
      >
        <Undo2 className="w-5 h-5" />
        <span className="text-[11px]">Track</span>
      </button>

      <div className="flex flex-col items-center -mt-6">
        <button
          type="button"
          onClick={() => setPage('catalog')}
          aria-label="Browse catalog"
          className="wasl-pressable w-13 h-13 rounded-full bg-[#2E5D44] border-3 border-white text-white flex items-center justify-center shadow-md cursor-pointer"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => setPage('catalog')}
        className={`wasl-pressable flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg cursor-pointer ${
          page === 'catalog' ? 'text-[#17241D] font-bold' : 'text-white'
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
    BeneficiaryPageId,
    { title?: string; back?: () => void; variant?: 'white' | 'mint' }
  > = {
    login: {},
    signup: {},
    home: {},
    catalog: {
      title: selectedCategory === 'All' ? 'Shoping' : selectedCategory,
      back: () => setPage('home'),
    },
    filter: {
      title: 'filter',
      back: () => setPage('catalog'),
    },
    detail: {
      title: ' ',
      back: () => setPage('catalog'),
    },
    confirm: {},
    track: {
      title: ' ',
      back: () => setPage('home'),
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
      activeRole="beneficiary"
      onSelectRole={onSelectRole}
      onResetDemo={onResetDemo}
      pageTitle={pageHeaderConfig[page].title}
      onBack={pageHeaderConfig[page].back}
      headerVariant={pageHeaderConfig[page].variant || 'white'}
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
                  value={beneficiaryName}
                  onChange={(e) => setBeneficiaryName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-full bg-transparent border border-[#C9A489] text-sm focus:outline-none focus:bg-white/40"
                />
              </div>

              <div>
                <label className="block text-xs text-[#2E5D44] mb-1 pl-2">
                  Password
                </label>
                <input
                  type="password"
                  defaultValue="••••••••"
                  className="w-full px-4 py-2.5 rounded-full bg-transparent border border-[#C9A489] text-sm focus:outline-none focus:bg-white/40"
                />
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
                value={beneficiaryName}
                onChange={(e) => setBeneficiaryName(e.target.value)}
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

      {/* PAGE: HOME */}
      {page === 'home' && (
        <div className="flex-1 p-5 space-y-5 bg-white wasl-pop-in">
          <div className="flex items-center justify-between">
            <WaslLogo className="w-16 h-11" showText />

            <button
              type="button"
              onClick={() => setPage('track')}
              aria-label="Order tracking"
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
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage('catalog');
                }}
                placeholder="Search clothes..."
                className="w-full pl-9 pr-4 py-1.5 rounded-full border border-[#7D9181] bg-white text-sm"
              />
            </div>

            <button
              type="button"
              onClick={() => setPage('filter')}
              aria-label="Filter"
              className="wasl-pressable p-1.5 text-[#17241D] cursor-pointer"
            >
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setPage('catalog');
            }}
            className="wasl-card-press w-full rounded-[28px] overflow-hidden h-44 sm:h-48 block cursor-pointer"
          >
            <img
              src={RACK_BANNER_URL}
              alt="Approved clothing rack"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </button>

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
                  setSelectedCategory(cat);
                  setPage('catalog');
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

      {/* PAGE: CATALOG */}
      {page === 'catalog' && (
        <div className="flex-1 p-5 space-y-4 bg-gradient-to-b from-white via-[#F5F9F5] to-[#B8CBB9] wasl-pop-in">
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {(['All', ...Object.values(ClothingCategory)] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`wasl-pressable px-3 py-1 rounded-full text-xs font-medium border cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#2E5D44] text-white border-[#2E5D44]'
                        : 'bg-white text-[#55665C] border-[#7D9181]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            <button
              type="button"
              onClick={() => setPage('filter')}
              aria-label="Filter"
              className="wasl-pressable inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-[#7D9181] bg-white text-xs text-[#17241D] cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>filter</span>
            </button>
          </div>

          {filteredItems.length === 0 ? (
            <div className="text-center py-12 space-y-3 bg-white/80 rounded-2xl p-6">
              <p className="text-sm text-[#55665C]">
                No items match your selected filter.
              </p>
              <PressButton
                variant="secondary"
                className="px-4 py-2 text-xs"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedSizeFilter('All');
                  setSearchQuery('');
                }}
              >
                Show All
              </PressButton>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  onClick={() => handleOpenItem(item)}
                  className="wasl-card-press cursor-pointer flex flex-col"
                >
                  <div className="aspect-[3/4] rounded-md border border-[#7D9181] bg-white overflow-hidden relative">
                    <GarmentImage
                      src={item.imageUrl}
                      alt={item.title}
                      category={item.category}
                    />
                  </div>
                  <div className="flex items-center justify-between pt-1.5 px-0.5">
                    <span className="text-xs font-medium text-[#17241D] truncate">
                      {item.title}
                    </span>
                    <button
                      type="button"
                      aria-label={`Request ${item.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenItem(item);
                      }}
                      className="wasl-pressable w-6 h-6 rounded-full bg-[#2E5D44] text-white flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* PAGE: FILTER */}
      {page === 'filter' && (
        <div className="flex-1 p-6 flex flex-col justify-between bg-white wasl-pop-in">
          <div className="border border-[#7D9181] rounded-md p-5 space-y-6 my-auto">
            <div>
              <h2 className="text-sm font-semibold text-[#17241D] text-center mb-4">
                type of clothing
              </h2>
              <div className="space-y-3 max-w-[220px] mx-auto">
                {[
                  { label: 'men', val: ClothingCategory.MEN },
                  { label: 'women', val: ClothingCategory.WOMEN },
                  { label: 'children', val: ClothingCategory.KIDS },
                ].map((opt) => {
                  const active = selectedCategory === opt.val;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() =>
                        setSelectedCategory(active ? 'All' : opt.val)
                      }
                      className="wasl-pressable w-full flex items-center justify-between py-1 text-sm text-[#17241D] cursor-pointer"
                    >
                      <span>{opt.label}</span>
                      <span
                        className={`w-4 h-4 rounded-xs border flex items-center justify-center ${
                          active
                            ? 'bg-[#2E5D44] border-[#2E5D44] text-white'
                            : 'border-[#7D9181] bg-[#EEF3EF]'
                        }`}
                      >
                        {active && <Check className="w-3 h-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-[#7D9181] pt-4">
              <div className="flex items-center justify-between gap-1.5 border border-[#7D9181] rounded-md px-2.5 py-2">
                {FILTER_SIZES.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() =>
                      setSelectedSizeFilter(
                        selectedSizeFilter === sz ? 'All' : sz
                      )
                    }
                    className={`wasl-pressable px-2 py-1 rounded text-xs font-mono uppercase cursor-pointer ${
                      selectedSizeFilter === sz
                        ? 'bg-[#2E5D44] text-white font-bold'
                        : 'text-[#17241D] hover:bg-[#EEF3EF]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
                <span className="text-xs text-[#55665C] pl-1">size</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-6">
            <PressButton
              variant="primary"
              className="py-2.5 rounded-full text-sm font-medium"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedSizeFilter('All');
              }}
            >
              reset
            </PressButton>
            <PressButton
              variant="primary"
              className="py-2.5 rounded-full text-sm font-medium"
              onClick={() => setPage('catalog')}
            >
              apply
            </PressButton>
          </div>
        </div>
      )}

      {/* PAGE: ITEM DETAIL + REQUEST FORM */}
      {page === 'detail' && (
        <form
          onSubmit={handleSubmitOrder}
          className="flex-1 p-5 space-y-4 bg-white wasl-pop-in"
        >
          <div className="w-48 h-56 mx-auto rounded-md border border-[#7D9181] bg-white overflow-hidden">
            <GarmentImage
              src={activeItem?.imageUrl}
              alt={activeItem?.title || 'Clothing item'}
              category={activeItem?.category || ClothingCategory.WOMEN}
            />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-lg font-bold text-[#17241D]">
              {activeItem?.title || 'Clothing Item'}
            </h2>
            <div className="text-xs text-[#17241D]">
              size: <span className="font-mono">{activeItem?.size || 'M'}</span>
            </div>
            <div className="text-xs text-[#17241D]">
              Type: {activeItem?.category || ClothingCategory.WOMEN}&apos;s
            </div>
            <p className="text-xs text-[#55665C]">
              Description: {activeItem?.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-[#EEF3EF]">
            <input
              type="text"
              value={beneficiaryName}
              onChange={(e) => setBeneficiaryName(e.target.value)}
              placeholder="Full name"
              className="px-3 py-2 rounded-xl border border-[#C9A489] text-xs"
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Mobile number"
              className="px-3 py-2 rounded-xl border border-[#C9A489] text-xs font-mono"
            />
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="City"
              className="px-3 py-2 rounded-xl border border-[#C9A489] text-xs"
            />
            <div className="relative">
              <MapPin className="w-3.5 h-3.5 text-[#55665C] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Address"
                className="w-full pl-8 pr-2.5 py-2 rounded-xl border border-[#C9A489] text-xs"
              />
            </div>
          </div>

          <PressButton
            type="submit"
            variant="primary"
            disabled={isSubmitting}
            className="w-full py-3 rounded-full text-sm font-semibold"
          >
            {isSubmitting ? 'submitting...' : 'submit request'}
          </PressButton>
        </form>
      )}

      {/* PAGE: CONFIRMATION OF RECEIPT (Full Mint Green) */}
      {page === 'confirm' && (
        <div className="flex-1 bg-[#E1EDE2] p-8 flex flex-col justify-between text-center wasl-pop-in">
          <div className="pt-8">
            <h2 className="text-lg font-medium text-[#17241D]">
              confirmation
              <br />
              of receipt
            </h2>
          </div>

          <div className="space-y-6 my-auto">
            <div className="w-24 h-24 rounded-full border-4 border-[#2E5D44] flex items-center justify-center mx-auto text-[#2E5D44]">
              <Check className="w-12 h-12" strokeWidth={2.8} />
            </div>

            <div className="space-y-1.5">
              <div className="text-sm font-medium text-[#17241D]">
                Order placed successfully
              </div>
              <div className="text-xs text-[#2E4234]">
                Thank you for your order from Wasl ♡
              </div>
              {latestRequest?.id && (
                <div className="text-xs font-mono text-[#2E5D44] pt-1">
                  {latestRequest.id}
                </div>
              )}
            </div>

            <div>
              <PressButton
                variant="primary"
                className="px-6 py-2 rounded-full text-xs"
                onClick={() => setPage('track')}
              >
                Track Order
              </PressButton>
            </div>
          </div>

          <div className="flex justify-start">
            <button
              type="button"
              onClick={() => setPage('catalog')}
              aria-label="Back to catalog"
              className="wasl-pressable w-9 h-9 rounded-full flex items-center justify-center text-[#17241D] hover:bg-black/5 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* PAGE: TRACK ORDER */}
      {page === 'track' && trackedOrder && (
        <div className="flex-1 p-5 space-y-5 flex flex-col bg-white wasl-pop-in">
          <div className="w-28 h-32 mx-auto rounded-md border border-[#7D9181] overflow-hidden bg-white shrink-0">
            <GarmentImage
              src={
                donations.find((d) => d.id === trackedOrder.itemId)?.imageUrl ||
                approvedItems[0]?.imageUrl
              }
              alt={trackedOrder.itemTitle}
              category={trackedOrder.category}
            />
          </div>

          <div className="rounded-xl border border-[#8A9A8E] p-6 flex-1 flex flex-col justify-center relative">
            <ol className="space-y-7 relative">
              <span
                aria-hidden="true"
                className="absolute left-5 top-5 bottom-5 w-0.5 bg-[#2E5D44]/60"
              />
              {[
                { label: 'Request received', icon: FileText },
                { label: 'Under review', icon: Clock },
                { label: 'Approved', icon: Check },
                { label: 'Delivering', icon: Truck },
              ].map((step, idx) => {
                const activeIdx = getOrderStepIndex(trackedOrder.status);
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
                    <span
                      className={`text-sm ${
                        done
                          ? 'font-semibold text-[#17241D]'
                          : 'text-[#55665C]'
                      }`}
                    >
                      {step.label}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      )}

      {/* PAGE: PROFILE */}
      {page === 'profile' && (
        <div className="flex-1 p-6 space-y-6 bg-white relative overflow-hidden wasl-pop-in">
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
            <div className="w-22 h-22 rounded-full bg-[#DCDCDC] border border-[#C9A489] flex items-center justify-center text-2xl font-bold text-[#2E5D44]">
              {beneficiaryName.charAt(0)}
            </div>
            <h2 className="text-sm font-semibold text-[#17241D]">
              {beneficiaryName}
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
              onClick={() => setPage('track')}
              className="wasl-pressable w-full py-4 px-2 flex items-center justify-between text-sm text-[#17241D] cursor-pointer"
            >
              <span className="flex items-center gap-3">
                <ShoppingCart className="w-4 h-4 text-[#55665C]" />
                <span>My orders</span>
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
                value={beneficiaryName}
                onChange={(e) => setBeneficiaryName(e.target.value)}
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
                Address
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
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
