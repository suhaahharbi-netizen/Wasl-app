import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import {
  INITIAL_DONATIONS,
  INITIAL_REQUESTS,
  INITIAL_USERS,
} from './src/data/initialData.ts';
import {
  BeneficiaryRequest,
  ClothingCategory,
  ClothingSize,
  DonationItem,
  DonationStatus,
  GarmentCondition,
  OrderStatus,
  PlatformUser,
  UserRole,
} from './src/types/wasl.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const DATA_DIR = path.resolve(__dirname, '.data');
const DB_FILE = path.join(DATA_DIR, 'wasl-store.json');

interface WaslStore {
  donations: DonationItem[];
  requests: BeneficiaryRequest[];
  users: PlatformUser[];
}

function createInitialStore(): WaslStore {
  return {
    donations: [...INITIAL_DONATIONS],
    requests: [...INITIAL_REQUESTS],
    users: [...INITIAL_USERS],
  };
}

function loadStore(): WaslStore {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<WaslStore>;
      const validDonations =
        Array.isArray(parsed.donations) &&
        parsed.donations.every((d) =>
          Object.values(DonationStatus).includes(d.status)
        );
      const validRequests =
        Array.isArray(parsed.requests) &&
        parsed.requests.every((r) =>
          Object.values(OrderStatus).includes(r.status)
        );
      const validUsers =
        Array.isArray(parsed.users) &&
        parsed.users.every((u) => Object.values(UserRole).includes(u.role));

      if (validDonations && validRequests && validUsers) {
        return {
          donations: parsed.donations!,
          requests: parsed.requests!,
          users: parsed.users!,
        };
      }
    }
  } catch {
    // Fallback to initial store
  }
  const initial = createInitialStore();
  saveStore(initial);
  return initial;
}

function saveStore(store: WaslStore): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(store, null, 2), 'utf-8');
  } catch {
    // Keep operating in-memory if filesystem write fails
  }
}

let store: WaslStore = loadStore();

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '12mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'wasl-platform' });
  });

  app.get('/api/state', (_req, res) => {
    res.json(store);
  });

  app.post('/api/reset', (_req, res) => {
    store = createInitialStore();
    saveStore(store);
    res.json(store);
  });

  app.post('/api/auth/signup', (req, res) => {
    const { name, city, phone, email, role } = req.body as {
      name?: string;
      city?: string;
      phone?: string;
      email?: string;
      role?: UserRole;
    };

    const cleanName = (name || '').trim();
    const cleanCity = (city || 'Riyadh').trim();
    const userRole =
      role === UserRole.BENEFICIARY ? UserRole.BENEFICIARY : UserRole.DONOR;

    if (!cleanName) {
      res.status(400).json({ error: 'Name is required' });
      return;
    }

    const existing = store.users.find(
      (u) =>
        u.name.toLowerCase() === cleanName.toLowerCase() && u.role === userRole
    );
    if (existing) {
      res.json({ user: existing, users: store.users });
      return;
    }

    const now = new Date();
    const joinedAt = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}`;
    const newUser: PlatformUser = {
      id: `USR-${String(store.users.length + 1).padStart(2, '0')}`,
      name: cleanName,
      city: cleanCity,
      phone: phone?.trim(),
      email: email?.trim(),
      role: userRole,
      count: 0,
      joinedAt,
    };

    store.users = [newUser, ...store.users];
    saveStore(store);
    res.status(201).json({ user: newUser, users: store.users });
  });

  app.post('/api/donations', (req, res) => {
    const {
      title,
      category,
      size,
      condition,
      donorName,
      city,
      pickupAddress,
      description,
      imageUrl,
      images,
    } = req.body as Partial<DonationItem>;

    if (!title || !title.trim()) {
      res.status(400).json({ error: 'Clothing type is required' });
      return;
    }

    const cleanDonor = (donorName || 'Sarah Ahmed').trim();
    const cleanCity = (city || 'Riyadh').trim();
    const nextNum = 1042 + store.donations.length;
    const gallery = Array.isArray(images) && images.length > 0
      ? images
      : imageUrl
        ? [imageUrl]
        : [];

    const newItem: DonationItem = {
      id: `WSL-${nextNum}`,
      title: title.trim(),
      category: Object.values(ClothingCategory).includes(
        category as ClothingCategory
      )
        ? (category as ClothingCategory)
        : ClothingCategory.WOMEN,
      size: Object.values(ClothingSize).includes(size as ClothingSize)
        ? (size as ClothingSize)
        : ClothingSize.M,
      condition: Object.values(GarmentCondition).includes(
        condition as GarmentCondition
      )
        ? (condition as GarmentCondition)
        : GarmentCondition.LIKE_NEW,
      donorName: cleanDonor,
      city: cleanCity,
      pickupAddress: pickupAddress?.trim() || 'To be coordinated upon pickup',
      description: (
        description || 'Clean item packaged and ready for inspection.'
      ).trim(),
      imageUrl: gallery[0] || imageUrl,
      images: gallery,
      status: DonationStatus.PENDING,
      createdAt: 'Just now',
    };

    store.donations = [newItem, ...store.donations];

    const existingUser = store.users.find(
      (u) =>
        u.name.toLowerCase() === cleanDonor.toLowerCase() &&
        u.role === UserRole.DONOR
    );
    if (existingUser) {
      store.users = store.users.map((u) =>
        u.id === existingUser.id ? { ...u, count: u.count + 1 } : u
      );
    } else {
      store.users = [
        {
          id: `USR-${String(store.users.length + 1).padStart(2, '0')}`,
          name: cleanDonor,
          city: cleanCity,
          role: UserRole.DONOR,
          count: 1,
          joinedAt: '2026/12',
        },
        ...store.users,
      ];
    }

    saveStore(store);
    res.status(201).json({ donation: newItem, state: store });
  });

  app.patch('/api/donations/:id', (req, res) => {
    const { id } = req.params;
    const { status, adminNote } = req.body as {
      status?: DonationStatus;
      adminNote?: string;
    };

    if (!status || !Object.values(DonationStatus).includes(status)) {
      res.status(400).json({ error: 'Valid donation status is required' });
      return;
    }

    const found = store.donations.find((d) => d.id === id);
    if (!found) {
      res.status(404).json({ error: 'Donation not found' });
      return;
    }

    store.donations = store.donations.map((d) =>
      d.id === id
        ? { ...d, status, adminNote: adminNote?.trim() || d.adminNote }
        : d
    );
    saveStore(store);
    res.json({ state: store });
  });

  app.post('/api/requests', (req, res) => {
    const {
      beneficiaryName,
      city,
      phone,
      address,
      category,
      size,
      itemId,
      itemTitle,
      notes,
    } = req.body as Partial<BeneficiaryRequest>;

    if (!itemTitle || !itemTitle.trim()) {
      res.status(400).json({ error: 'Requested item title is required' });
      return;
    }

    const cleanName = (beneficiaryName || 'Norah Mohmed').trim();
    const cleanCity = (city || 'Riyadh').trim();
    const nextNum = 3013 + store.requests.length;

    const newRequest: BeneficiaryRequest = {
      id: `REQ-${nextNum}`,
      beneficiaryName: cleanName,
      city: cleanCity,
      phone: (phone || '0550000000').trim(),
      address: address?.trim(),
      category: Object.values(ClothingCategory).includes(
        category as ClothingCategory
      )
        ? (category as ClothingCategory)
        : ClothingCategory.WOMEN,
      size: Object.values(ClothingSize).includes(size as ClothingSize)
        ? (size as ClothingSize)
        : ClothingSize.M,
      itemId,
      itemTitle: itemTitle.trim(),
      notes: (notes || '').trim(),
      status: OrderStatus.UNDER_REVIEW,
      createdAt: 'Just now',
    };

    store.requests = [newRequest, ...store.requests];

    const existingUser = store.users.find(
      (u) =>
        u.name.toLowerCase() === cleanName.toLowerCase() &&
        u.role === UserRole.BENEFICIARY
    );
    if (existingUser) {
      store.users = store.users.map((u) =>
        u.id === existingUser.id ? { ...u, count: u.count + 1 } : u
      );
    } else {
      store.users = [
        {
          id: `USR-${String(store.users.length + 1).padStart(2, '0')}`,
          name: cleanName,
          city: cleanCity,
          phone: phone?.trim(),
          role: UserRole.BENEFICIARY,
          count: 1,
          joinedAt: '2026/12',
        },
        ...store.users,
      ];
    }

    saveStore(store);
    res.status(201).json({ request: newRequest, state: store });
  });

  app.patch('/api/requests/:id', (req, res) => {
    const { id } = req.params;
    const { status } = req.body as { status?: OrderStatus };

    if (!status || !Object.values(OrderStatus).includes(status)) {
      res.status(400).json({ error: 'Valid order status is required' });
      return;
    }

    const found = store.requests.find((r) => r.id === id);
    if (!found) {
      res.status(404).json({ error: 'Request not found' });
      return;
    }

    store.requests = store.requests.map((r) =>
      r.id === id ? { ...r, status } : r
    );
    saveStore(store);
    res.json({ state: store });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Wasl server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
