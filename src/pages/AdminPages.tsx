import React, { useMemo, useState } from 'react';
import {
  Check,
  CheckCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pencil,
  Search,
  Truck,
  UserCheck,
  X,
} from 'lucide-react';
import {
  BeneficiaryRequest,
  DonationItem,
  DonationStatus,
  OrderStatus,
  PlatformUser,
  UserRole,
} from '../types/wasl';
import { PressButton } from '../components/PressButton';
import { GarmentImage } from '../components/GarmentImage';
import { WaslLogo } from '../components/WaslLogo';
import {
  AdminApprovedCheckIcon,
  AdminBoxReviewIcon,
  AdminRequestsBoxesIcon,
  AdminUsersGroupIcon,
  CornerClouds,
  HangerHeartArt,
} from '../components/WaslArtwork';
import { AppRole, AppShell } from '../components/AppShell';

export type AdminPageId =
  | 'login'
  | 'dashboard'
  | 'review'
  | 'approve'
  | 'success'
  | 'users'
  | 'orders'
  | 'approved';

interface AdminPagesProps {
  donations: DonationItem[];
  requests: BeneficiaryRequest[];
  users: PlatformUser[];
  onSelectRole: (role: AppRole) => void;
  onResetDemo: () => void;
  onUpdateDonationStatus: (
    id: string,
    status: DonationStatus,
    adminNote?: string
  ) => Promise<void>;
  onUpdateRequestStatus: (id: string, status: OrderStatus) => Promise<void>;
}

const AVATAR_BG = [
  'bg-[#FDE2C8] text-[#B85D19]',
  'bg-[#E5ECEF] text-[#2B4154]',
  'bg-[#F9E79F] text-[#7D6608]',
];

export const AdminPages: React.FC<AdminPagesProps> = ({
  donations,
  requests,
  users,
  onSelectRole,
  onResetDemo,
  onUpdateDonationStatus,
  onUpdateRequestStatus,
}) => {
  const [page, setPage] = useState<AdminPageId>('login');
  const [reviewFilter, setReviewFilter] = useState<
    DonationStatus.PENDING | DonationStatus.APPROVED | DonationStatus.REJECTED
  >(DonationStatus.PENDING);
  const [userRoleTab, setUserRoleTab] = useState<UserRole>(UserRole.DONOR);
  const [userSearch, setUserSearch] = useState('');
  const [inspectItem, setInspectItem] = useState<DonationItem | null>(
    donations[0] || null
  );
  const [adminNote, setAdminNote] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const pendingDonations = useMemo(
    () => donations.filter((d) => d.status === DonationStatus.PENDING),
    [donations]
  );
  const approvedDonations = useMemo(
    () => donations.filter((d) => d.status === DonationStatus.APPROVED),
    [donations]
  );
  const rejectedDonations = useMemo(
    () => donations.filter((d) => d.status === DonationStatus.REJECTED),
    [donations]
  );

  const visibleReviewList =
    reviewFilter === DonationStatus.PENDING
      ? pendingDonations
      : reviewFilter === DonationStatus.APPROVED
        ? approvedDonations
        : rejectedDonations;

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      if (u.role !== userRoleTab) return false;
      if (
        userSearch.trim() &&
        !u.name.toLowerCase().includes(userSearch.trim().toLowerCase()) &&
        !u.city.toLowerCase().includes(userSearch.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [users, userRoleTab, userSearch]);

  const handleOpenInspect = (item: DonationItem) => {
    setInspectItem(item);
    setAdminNote(item.adminNote || '');
    setPage('approve');
  };

  const handleDecision = async (
    item: DonationItem,
    decision: DonationStatus.APPROVED | DonationStatus.REJECTED
  ) => {
    setIsUpdating(true);
    try {
      await onUpdateDonationStatus(
        item.id,
        decision,
        adminNote.trim() || undefined
      );
      setPage('success');
    } finally {
      setIsUpdating(false);
    }
  };

  const pageHeaderConfig: Record<
    AdminPageId,
    { title?: string; back?: () => void; variant?: 'white' | 'sage' | 'mint' }
  > = {
    login: {},
    dashboard: {
      title: 'Dashboard',
      back: () => setPage('login'),
    },
    review: {
      title: 'review requests',
      back: () => setPage('dashboard'),
    },
    approve: {
      title: 'approve request',
      back: () => setPage('review'),
      variant: 'sage',
    },
    success: {},
    users: {
      title: 'Manage Users',
      back: () => setPage('dashboard'),
    },
    orders: {
      title: 'Review Donation order',
      back: () => setPage('dashboard'),
    },
    approved: {
      title: 'Approved Requests',
      back: () => setPage('dashboard'),
    },
  };

  return (
    <AppShell
      activeRole="admin"
      onSelectRole={onSelectRole}
      onResetDemo={onResetDemo}
      pageTitle={pageHeaderConfig[page].title}
      onBack={pageHeaderConfig[page].back}
      headerVariant={pageHeaderConfig[page].variant || 'white'}
    >
      {/* PAGE: ADMIN LOGIN */}
      {page === 'login' && (
        <div className="flex-1 bg-[#BDC9BD] p-6 sm:p-9 flex flex-col justify-between text-[#17241D] wasl-pop-in">
          <div className="flex items-start justify-between">
            <button
              type="button"
              onClick={() => onSelectRole('welcome')}
              aria-label="Back to role selection"
              className="wasl-pressable w-9 h-9 rounded-full flex items-center justify-center text-[#2E5D44] hover:bg-white/30 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <WaslLogo className="w-16 h-11" showText />
          </div>

          <div className="max-w-xs w-full mx-auto space-y-6 my-auto">
            <div className="flex justify-center">
              <div className="w-20 h-20 rounded-full bg-white/30 flex items-center justify-center text-[#111915]">
                <UserCheck className="w-11 h-11" />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs text-[#2E5D44] mb-1 pl-2">
                  Username
                </label>
                <input
                  type="text"
                  defaultValue="admin_wasl"
                  className="w-full px-4 py-2.5 rounded-full bg-transparent border border-[#7D9181] text-sm focus:outline-none focus:bg-white/40"
                />
              </div>

              <div>
                <label className="block text-xs text-[#2E5D44] mb-1 pl-2">
                  Password
                </label>
                <input
                  type="password"
                  defaultValue="••••••••"
                  className="w-full px-4 py-2.5 rounded-full bg-transparent border border-[#7D9181] text-sm focus:outline-none focus:bg-white/40"
                />
              </div>
            </div>

            <div className="text-center pt-2">
              <PressButton
                variant="primary"
                className="w-40 mx-auto py-2.5 rounded-full text-sm font-semibold"
                onClick={() => setPage('dashboard')}
              >
                Login
              </PressButton>
            </div>
          </div>

          <div className="h-6" />
        </div>
      )}

      {/* PAGE: ADMIN DASHBOARD (Asymmetric 2-column staggered cards matching Figma) */}
      {page === 'dashboard' && (
        <div className="flex-1 p-6 bg-white flex items-center justify-center wasl-pop-in">
          <div className="grid grid-cols-2 gap-4 w-full max-w-sm items-start">
            {/* Left column */}
            <div className="space-y-5">
              <button
                type="button"
                onClick={() => setPage('orders')}
                className="wasl-card-press w-full p-5 rounded-2xl border border-[#C9A489] bg-white flex flex-col items-center text-center gap-3 cursor-pointer"
              >
                <AdminBoxReviewIcon className="w-16 h-16" />
                <div className="w-full flex justify-end pr-1 text-[#2E5D44]">
                  <ChevronRight className="w-4 h-4" />
                </div>
                <div className="text-sm font-medium text-[#C96B3B] leading-tight">
                  Review
                  <br />
                  Donation
                  <br />
                  order
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setReviewFilter(DonationStatus.PENDING);
                  setPage('review');
                }}
                className="wasl-card-press w-full p-5 rounded-2xl border border-[#C9A489] bg-white flex flex-col items-center text-center gap-3 cursor-pointer"
              >
                <AdminRequestsBoxesIcon className="w-16 h-16" />
                <div className="text-sm font-medium text-[#C96B3B] leading-tight">
                  Donation
                  <br />
                  Requests
                </div>
              </button>
            </div>

            {/* Right column (staggered down just like the Figma screenshot) */}
            <div className="space-y-5 mt-12">
              <button
                type="button"
                onClick={() => setPage('users')}
                className="wasl-card-press w-full p-5 rounded-2xl border border-[#C9A489] bg-white flex flex-col items-center text-center gap-3 cursor-pointer"
              >
                <AdminUsersGroupIcon className="w-16 h-16" />
                <div className="w-full flex justify-end pr-1 text-[#2E5D44]">
                  <ChevronRight className="w-4 h-4" />
                </div>
                <div className="text-sm font-medium text-[#C96B3B]">Users</div>
              </button>

              <button
                type="button"
                onClick={() => setPage('approved')}
                className="wasl-card-press w-full p-5 rounded-2xl border border-[#C9A489] bg-white flex flex-col items-center text-center gap-3 cursor-pointer"
              >
                <AdminApprovedCheckIcon className="w-16 h-16" />
                <div className="text-sm font-medium text-[#C96B3B] leading-tight">
                  Approved
                  <br />
                  Requests
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PAGE: REVIEW REQUESTS */}
      {page === 'review' && (
        <div className="flex-1 p-5 space-y-5 bg-white wasl-pop-in">
          <div className="flex items-center justify-center gap-3 flex-wrap">
            {[
              { label: 'acceptable', val: DonationStatus.APPROVED },
              { label: 'under review', val: DonationStatus.PENDING },
              { label: 'rejected', val: DonationStatus.REJECTED },
            ].map((tab) => {
              const active = reviewFilter === tab.val;
              return (
                <button
                  key={tab.val}
                  type="button"
                  onClick={() => setReviewFilter(tab.val)}
                  className={`wasl-pressable px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                    active
                      ? 'bg-[#94B097] text-[#17241D] font-semibold'
                      : 'bg-[#DCE6DD] text-[#2E5D44]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {visibleReviewList.length === 0 ? (
            <div className="text-center py-14 text-sm text-[#55665C]">
              No requests in this status right now.
            </div>
          ) : (
            <div className="space-y-3">
              {visibleReviewList.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleOpenInspect(item)}
                  className="wasl-card-press p-3 rounded-2xl border border-[#7D9181] bg-[#DCE5DD] flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-16 h-20 rounded-md overflow-hidden border border-[#7D9181] shrink-0 bg-white">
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
                      <div className="text-xs text-[#2E4234] mt-0.5">
                        {item.donorName} · {item.size}
                      </div>
                    </div>
                  </div>

                  <div
                    className="flex items-center gap-2 shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      aria-label="Reject"
                      disabled={isUpdating}
                      onClick={() =>
                        handleDecision(item, DonationStatus.REJECTED)
                      }
                      className="wasl-pressable w-8 h-8 rounded-full border border-[#55665C] bg-white/80 text-[#17241D] hover:text-[#C44D2B] hover:border-[#C44D2B] flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Inspect & approve"
                      disabled={isUpdating}
                      onClick={() => handleOpenInspect(item)}
                      className="wasl-pressable w-8 h-8 rounded-full border border-[#55665C] bg-white/80 text-[#17241D] hover:bg-[#2E5D44] hover:text-white hover:border-[#2E5D44] flex items-center justify-center cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* PAGE: APPROVE REQUEST (Full Sage Green Inspection Page) */}
      {page === 'approve' && inspectItem && (
        <div className="flex-1 bg-[#9CB09F] p-6 sm:p-8 flex flex-col justify-between text-center wasl-pop-in">
          <div className="max-w-xs w-full mx-auto space-y-5 my-auto">
            <div className="w-52 h-64 mx-auto overflow-hidden bg-white shadow-sm">
              <GarmentImage
                src={inspectItem.imageUrl}
                alt={inspectItem.title}
                category={inspectItem.category}
              />
            </div>

            <div className="space-y-1">
              <h2 className="text-base font-medium text-[#17241D]">
                Do you want to approve this request?
              </h2>
              <p className="text-xs text-[#2E4234]">
                {inspectItem.title} · {inspectItem.donorName}
              </p>
            </div>

            <input
              type="text"
              value={adminNote}
              onChange={(e) => setAdminNote(e.target.value)}
              placeholder="Optional note..."
              className="w-full px-4 py-2 rounded-full bg-white/60 border border-white text-xs text-[#17241D] text-center focus:outline-none focus:bg-white"
            />

            <div className="space-y-2.5 max-w-[200px] mx-auto pt-1">
              <button
                type="button"
                disabled={isUpdating}
                onClick={() =>
                  handleDecision(inspectItem, DonationStatus.APPROVED)
                }
                className="wasl-pressable w-full py-2 rounded-full bg-white hover:bg-[#2E5D44] hover:text-white text-[#55665C] text-sm font-medium shadow-xs cursor-pointer"
              >
                approve
              </button>
              <button
                type="button"
                disabled={isUpdating}
                onClick={() =>
                  handleDecision(inspectItem, DonationStatus.REJECTED)
                }
                className="wasl-pressable w-full py-2 rounded-full bg-white hover:bg-[#C44D2B] hover:text-white text-[#55665C] text-sm font-medium shadow-xs cursor-pointer"
              >
                reject
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PAGE: OPERATION SUCCESSFUL */}
      {page === 'success' && (
        <div className="flex-1 bg-white p-6 flex flex-col justify-between text-center relative overflow-hidden min-h-[600px] wasl-pop-in">
          <CornerClouds />

          <div className="relative z-10 flex justify-start">
            <button
              type="button"
              onClick={() => setPage('dashboard')}
              aria-label="Back to dashboard"
              className="wasl-pressable w-9 h-9 rounded-full flex items-center justify-center text-[#2E5D44] hover:bg-white/60 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>

          <div className="relative z-10 space-y-5 my-auto">
            <div className="flex justify-center text-[#2E5D44]">
              <CheckCheck className="w-12 h-12" strokeWidth={2.2} />
            </div>

            <h2 className="text-lg font-bold text-[#D95525]">
              operation successful
            </h2>

            <div className="flex justify-center pt-1">
              <HangerHeartArt className="w-64 h-auto" />
            </div>

            <div className="flex justify-center gap-3 pt-2">
              <PressButton
                variant="primary"
                className="px-5 py-2 rounded-full text-xs"
                onClick={() => setPage('review')}
              >
                Back to Review
              </PressButton>
              <PressButton
                variant="secondary"
                className="px-5 py-2 rounded-full text-xs"
                onClick={() => setPage('dashboard')}
              >
                Dashboard
              </PressButton>
            </div>
          </div>

          <div className="h-16" />
        </div>
      )}

      {/* PAGE: MANAGE USERS */}
      {page === 'users' && (
        <div className="flex-1 p-5 space-y-4 bg-white wasl-pop-in">
          {/* Full-width dark green pill bar matching Figma "Donors" */}
          <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-[#2E5D44]">
            {[
              { label: 'Donors', role: UserRole.DONOR },
              { label: 'Beneficiaries', role: UserRole.BENEFICIARY },
            ].map((tab) => (
              <button
                key={tab.role}
                type="button"
                onClick={() => setUserRoleTab(tab.role)}
                className={`wasl-pressable py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                  userRoleTab === tab.role
                    ? 'bg-[#2E5D44] text-white font-bold'
                    : 'bg-white/15 text-white/80 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-[#2E5D44] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
              placeholder="Search users..."
              className="w-full pl-10 pr-4 py-2 rounded-full border border-[#2E5D44] text-xs"
            />
          </div>

          <div className="space-y-3">
            {filteredUsers.map((u, i) => (
              <div
                key={u.id}
                className="px-4 py-3 rounded-xl border border-[#7D9181] flex items-center gap-4 bg-white"
              >
                <div
                  className={`w-12 h-12 rounded-full font-bold flex items-center justify-center text-base shrink-0 ${
                    AVATAR_BG[i % AVATAR_BG.length]
                  }`}
                >
                  {u.name.charAt(0)}
                </div>
                <div className="flex-1 text-center">
                  <div className="text-sm font-medium text-[#C96B3B]">
                    {u.name}
                  </div>
                  <div className="text-[11px] text-[#55665C]">
                    {u.city} · {u.count} items
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PAGE: BENEFICIARY ORDERS */}
      {page === 'orders' && (
        <div className="flex-1 p-5 space-y-3 bg-white wasl-pop-in">
          {requests.map((req) => (
            <div
              key={req.id}
              className="p-4 rounded-2xl border border-[#C9A489] space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[#17241D]">
                  {req.itemTitle}
                </span>
                <span className="text-xs font-mono text-[#2E5D44]">
                  {req.id}
                </span>
              </div>
              <div className="text-xs text-[#55665C] flex flex-wrap items-center gap-2">
                <span>Beneficiary: {req.beneficiaryName}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {req.city}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{req.phone}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#EEF3EF]">
                <span className="text-xs font-semibold text-[#2E5D44]">
                  {req.status}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <PressButton
                    variant="secondary"
                    disabled={
                      req.status === OrderStatus.APPROVED ||
                      req.status === OrderStatus.DELIVERING ||
                      req.status === OrderStatus.DELIVERED
                    }
                    className="px-2.5 py-1 text-xs"
                    onClick={() =>
                      onUpdateRequestStatus(req.id, OrderStatus.APPROVED)
                    }
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2E5D44]" />
                    <span>Approve</span>
                  </PressButton>

                  <PressButton
                    variant="outline"
                    disabled={
                      req.status === OrderStatus.DELIVERING ||
                      req.status === OrderStatus.DELIVERED
                    }
                    className="px-2.5 py-1 text-xs"
                    onClick={() =>
                      onUpdateRequestStatus(req.id, OrderStatus.DELIVERING)
                    }
                  >
                    <Truck className="w-3.5 h-3.5" />
                    <span>Deliver</span>
                  </PressButton>

                  <PressButton
                    variant="primary"
                    disabled={req.status === OrderStatus.DELIVERED}
                    className="px-2.5 py-1 text-xs"
                    onClick={() =>
                      onUpdateRequestStatus(req.id, OrderStatus.DELIVERED)
                    }
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Done</span>
                  </PressButton>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PAGE: APPROVED REQUESTS */}
      {page === 'approved' && (
        <div className="flex-1 p-5 space-y-3 bg-white wasl-pop-in">
          {approvedDonations.map((item) => (
            <div
              key={item.id}
              className="p-3 rounded-2xl border border-[#7D9181] bg-[#DCE5DD]/50 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-14 h-16 rounded-md overflow-hidden border border-[#7D9181] shrink-0 bg-white">
                  <GarmentImage
                    src={item.imageUrl}
                    alt={item.title}
                    category={item.category}
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#17241D] truncate">
                    {item.title}
                  </div>
                  <div className="text-xs text-[#55665C]">
                    {item.donorName} · {item.city} · {item.size}
                  </div>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-[#96C29A] text-[#17241D] shrink-0">
                acceptable
              </span>
            </div>
          ))}
        </div>
      )}
    </AppShell>
  );
};
