import {
  BeneficiaryRequest,
  DonationItem,
  DonationStatus,
  OrderStatus,
  PlatformUser,
  UserRole,
} from '../types/wasl';

export interface WaslStatePayload {
  donations: DonationItem[];
  requests: BeneficiaryRequest[];
  users: PlatformUser[];
}

export async function fetchWaslState(): Promise<WaslStatePayload> {
  const res = await fetch('/api/state');
  if (!res.ok) throw new Error('Failed to load Wasl state');
  return res.json();
}

export async function createDonation(
  payload: Omit<DonationItem, 'id' | 'status' | 'createdAt'>
): Promise<{ donation: DonationItem; state: WaslStatePayload }> {
  const res = await fetch('/api/donations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to create donation');
  return res.json();
}

export async function updateDonationStatusApi(
  id: string,
  status: DonationStatus,
  adminNote?: string
): Promise<{ state: WaslStatePayload }> {
  const res = await fetch(`/api/donations/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status, adminNote }),
  });
  if (!res.ok) throw new Error('Failed to update donation status');
  return res.json();
}

export async function createBeneficiaryRequest(
  payload: Omit<BeneficiaryRequest, 'id' | 'status' | 'createdAt'>
): Promise<{ request: BeneficiaryRequest; state: WaslStatePayload }> {
  const res = await fetch('/api/requests', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to submit request');
  return res.json();
}

export async function updateRequestStatusApi(
  id: string,
  status: OrderStatus
): Promise<{ state: WaslStatePayload }> {
  const res = await fetch(`/api/requests/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error('Failed to update request status');
  return res.json();
}

export async function registerUserApi(payload: {
  name: string;
  city: string;
  phone?: string;
  email?: string;
  role: UserRole;
}): Promise<{ user: PlatformUser; users: PlatformUser[] }> {
  const res = await fetch('/api/auth/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to register user');
  return res.json();
}

export async function resetWaslDemoApi(): Promise<WaslStatePayload> {
  const res = await fetch('/api/reset', { method: 'POST' });
  if (!res.ok) throw new Error('Failed to reset data');
  return res.json();
}
