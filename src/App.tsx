import { useEffect, useState } from 'react';
import {
  BeneficiaryRequest,
  DonationItem,
  DonationStatus,
  OrderStatus,
  PlatformUser,
  UserRole,
} from './types/wasl';
import {
  INITIAL_DONATIONS,
  INITIAL_REQUESTS,
  INITIAL_USERS,
} from './data/initialData';
import {
  createBeneficiaryRequest,
  createDonation,
  fetchWaslState,
  registerUserApi,
  resetWaslDemoApi,
  updateDonationStatusApi,
  updateRequestStatusApi,
} from './services/waslApi';
import { AppRole, AppShell } from './components/AppShell';
import { SplashPage } from './pages/SplashPage';
import { RoleSelectPage } from './pages/RoleSelectPage';
import { DonorPages } from './pages/DonorPages';
import { BeneficiaryPages } from './pages/BeneficiaryPages';
import { AdminPages } from './pages/AdminPages';

export default function App() {
  const [activeRole, setActiveRole] = useState<AppRole>('splash');
  const [donations, setDonations] = useState<DonationItem[]>(INITIAL_DONATIONS);
  const [requests, setRequests] =
    useState<BeneficiaryRequest[]>(INITIAL_REQUESTS);
  const [users, setUsers] = useState<PlatformUser[]>(INITIAL_USERS);

  useEffect(() => {
    let active = true;
    fetchWaslState()
      .then((data) => {
        if (!active) return;
        setDonations(data.donations);
        setRequests(data.requests);
        setUsers(data.users);
      })
      .catch(() => {
        // Keep initial seed data if backend is starting up
      });
    return () => {
      active = false;
    };
  }, []);

  const handleAddDonation = async (
    payload: Omit<DonationItem, 'id' | 'status' | 'createdAt'>
  ) => {
    const { donation, state } = await createDonation(payload);
    setDonations(state.donations);
    setRequests(state.requests);
    setUsers(state.users);
    return donation;
  };

  const handleSubmitBeneficiaryRequest = async (
    payload: Omit<BeneficiaryRequest, 'id' | 'status' | 'createdAt'>
  ) => {
    const { request, state } = await createBeneficiaryRequest(payload);
    setDonations(state.donations);
    setRequests(state.requests);
    setUsers(state.users);
    return request;
  };

  const handleUpdateDonationStatus = async (
    id: string,
    status: DonationStatus,
    adminNote?: string
  ) => {
    const { state } = await updateDonationStatusApi(id, status, adminNote);
    setDonations(state.donations);
    setRequests(state.requests);
    setUsers(state.users);
  };

  const handleUpdateRequestStatus = async (id: string, status: OrderStatus) => {
    const { state } = await updateRequestStatusApi(id, status);
    setDonations(state.donations);
    setRequests(state.requests);
    setUsers(state.users);
  };

  const handleRegisterUser = async (payload: {
    name: string;
    city: string;
    phone?: string;
    email?: string;
    role: UserRole;
  }) => {
    const { users: updatedUsers } = await registerUserApi(payload);
    setUsers(updatedUsers);
  };

  const handleResetDemo = async () => {
    const state = await resetWaslDemoApi();
    setDonations(state.donations);
    setRequests(state.requests);
    setUsers(state.users);
  };

  if (activeRole === 'donor') {
    return (
      <DonorPages
        donations={donations}
        onSelectRole={setActiveRole}
        onResetDemo={handleResetDemo}
        onAddDonation={handleAddDonation}
        onRegisterUser={handleRegisterUser}
      />
    );
  }

  if (activeRole === 'beneficiary') {
    return (
      <BeneficiaryPages
        donations={donations}
        requests={requests}
        onSelectRole={setActiveRole}
        onResetDemo={handleResetDemo}
        onSubmitRequest={handleSubmitBeneficiaryRequest}
        onRegisterUser={handleRegisterUser}
      />
    );
  }

  if (activeRole === 'admin') {
    return (
      <AdminPages
        donations={donations}
        requests={requests}
        users={users}
        onSelectRole={setActiveRole}
        onResetDemo={handleResetDemo}
        onUpdateDonationStatus={handleUpdateDonationStatus}
        onUpdateRequestStatus={handleUpdateRequestStatus}
      />
    );
  }

  return (
    <AppShell
      activeRole={activeRole}
      onSelectRole={setActiveRole}
      onResetDemo={handleResetDemo}
    >
      {activeRole === 'splash' ? (
        <SplashPage onContinue={() => setActiveRole('welcome')} />
      ) : (
        <RoleSelectPage onChooseRole={setActiveRole} />
      )}
    </AppShell>
  );
}
