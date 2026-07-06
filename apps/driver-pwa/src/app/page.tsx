'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  DispatchOrderStatus,
  ExpenseType,
  GpsSourceType,
  getNextStatuses,
  type UserRole,
} from '@fleetcare/types';

export const dynamic = 'force-dynamic';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') ||
  'http://localhost:3001';

type AuthUser = {
  id: string;
  organizationId: string;
  email: string;
  role: UserRole;
  name?: string | null;
};

type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
};

type DriverRecord = {
  id: string;
  name: string;
  phone: string;
  licenseNumber?: string | null;
  status: string;
  vehicle?: {
    id: string;
    plateNumber: string;
    vehicleType: string;
  } | null;
  activeOrder?: DispatchOrderRecord | null;
};

type DispatchOrderRecord = {
  id: string;
  status: DispatchOrderStatus;
  scheduledTime?: string | null;
  notes?: string | null;
  vehicle?: {
    id: string;
    plateNumber: string;
    vehicleType: string;
  } | null;
  driver?: DriverRecord | null;
  pickupLocation?: {
    id: string;
    name: string;
    address: string;
    latitude: number;
    longitude: number;
  } | null;
  deliveryLocation?: {
    id: string;
    name: string;
    address: string;
    latitude: number;
    longitude: number;
  } | null;
  events?: Array<{
    id: string;
    eventType: DispatchOrderStatus;
    timestamp: string;
    notes?: string | null;
  }>;
};

type VehicleLocation = {
  id: string;
  latitude: number;
  longitude: number;
  timestamp: string;
  sourceType: GpsSourceType;
  accuracy?: number | null;
};

type ExpenseRecord = {
  id: string;
  type: ExpenseType;
  amount: number;
  date: string;
  status: string;
  description?: string | null;
};

export default function DriverHomePage() {
  const [tokenPair, setTokenPair] = useState<{
    accessToken: string;
    refreshToken: string;
  } | null>(null);
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [driver, setDriver] = useState<DriverRecord | null>(null);
  const [orders, setOrders] = useState<DispatchOrderRecord[]>([]);
  const [locations, setLocations] = useState<VehicleLocation[]>([]);
  const [expenses, setExpenses] = useState<ExpenseRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loginEmail, setLoginEmail] = useState('driver@fleetcare.demo');
  const [loginPassword, setLoginPassword] = useState('password123');
  const [expenseForm, setExpenseForm] = useState({
    type: ExpenseType.FUEL,
    amount: '0',
    description: '',
  });

  useEffect(() => {
    const storedAccess = window.localStorage.getItem('fleetcare.accessToken');
    const storedRefresh = window.localStorage.getItem('fleetcare.refreshToken');

    if (storedAccess && storedRefresh) {
      setTokenPair({
        accessToken: storedAccess,
        refreshToken: storedRefresh,
      });
    }
  }, []);

  useEffect(() => {
    if (!tokenPair) {
      return;
    }

    void bootstrapSession(tokenPair);
  }, [tokenPair]);

  const activeOrder = useMemo(() => {
    return (
      orders.find((order) =>
        [
          DispatchOrderStatus.ASSIGNED,
          DispatchOrderStatus.DRIVER_ACCEPTED,
          DispatchOrderStatus.ARRIVED_PICKUP,
          DispatchOrderStatus.LOADED,
          DispatchOrderStatus.IN_TRANSIT,
        ].includes(order.status),
      ) ?? driver?.activeOrder ?? null
    );
  }, [driver?.activeOrder, orders]);

  const tripHistory = useMemo(() => {
    return [...orders].sort((first, second) =>
      (second.scheduledTime ?? '').localeCompare(first.scheduledTime ?? ''),
    );
  }, [orders]);

  async function bootstrapSession(tokens: {
    accessToken: string;
    refreshToken: string;
  }) {
    setLoading(true);
    setError(null);

    try {
      const me = await fetchJson<{ user: AuthUser | null }>('/api/auth/me', {
        token: tokens.accessToken,
      });
      setAuthUser(me.user);

      const drivers = await fetchJson<DriverRecord[]>('/api/drivers', {
        token: tokens.accessToken,
      });
      const matchedDriver =
        drivers.find((item) => item.id === me.user?.id || item.phone === me.user?.email) ??
        drivers.find((item) => item.status === 'ACTIVE') ??
        null;
      setDriver(matchedDriver);

      const allOrders = await fetchJson<DispatchOrderRecord[]>(
        '/api/dispatch-orders',
        {
          token: tokens.accessToken,
        },
      );
      const myOrders = matchedDriver
        ? allOrders.filter((order) => order.driver?.id === matchedDriver.id)
        : allOrders;
      setOrders(myOrders);

      if (matchedDriver?.vehicle?.id) {
        const latestLocations = await fetchJson<VehicleLocation[]>(
          `/api/gps/vehicles/${matchedDriver.vehicle.id}/locations`,
          {
            token: tokens.accessToken,
          },
        );
        setLocations(latestLocations);

        const myExpenses = await fetchJson<ExpenseRecord[]>('/api/expenses', {
          token: tokens.accessToken,
        });
        setExpenses(
          myExpenses.filter(
            (expense) =>
              expense.description?.includes(matchedDriver.name) ||
              expense.description?.includes(matchedDriver.vehicle?.plateNumber ?? '') ||
              expense.status,
          ),
        );
      }
    } catch (fetchError) {
      setError(
        fetchError instanceof Error
          ? fetchError.message
          : 'Không thể tải dữ liệu tài xế',
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetchJson<LoginResponse>('/api/auth/login', {
        method: 'POST',
        body: {
          email: loginEmail,
          password: loginPassword,
        },
      });

      window.localStorage.setItem('fleetcare.accessToken', response.accessToken);
      window.localStorage.setItem('fleetcare.refreshToken', response.refreshToken);
      setTokenPair({
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
      });
    } catch (loginError) {
      setError(
        loginError instanceof Error
          ? loginError.message
          : 'Đăng nhập thất bại',
      );
    } finally {
      setLoading(false);
    }
  }

  async function updateTripStatus(nextStatus: DispatchOrderStatus) {
    if (!activeOrder || !tokenPair) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await fetchJson(`/api/dispatch-orders/${activeOrder.id}/events`, {
        method: 'POST',
        token: tokenPair.accessToken,
        body: {
          currentStatus: activeOrder.status,
          nextStatus,
          notes: `Cập nhật từ ứng dụng tài xế: ${nextStatus}`,
        },
      });

      await bootstrapSession(tokenPair);
    } catch (tripError) {
      setError(
        tripError instanceof Error ? tripError.message : 'Không thể cập nhật chuyến',
      );
    } finally {
      setLoading(false);
    }
  }

  async function shareGps() {
    if (!activeOrder || !tokenPair || !driver?.vehicle?.id) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const position = await getCurrentPosition();
      await fetchJson('/api/gps/locations', {
        method: 'POST',
        token: tokenPair.accessToken,
        body: {
          vehicleId: driver.vehicle.id,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          sourceType: GpsSourceType.DRIVER_PHONE,
        },
      });

      await bootstrapSession(tokenPair);
    } catch (gpsError) {
      setError(
        gpsError instanceof Error ? gpsError.message : 'Không thể gửi GPS',
      );
    } finally {
      setLoading(false);
    }
  }

  async function submitExpense(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!driver || !tokenPair) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await fetchJson('/api/expenses', {
        method: 'POST',
        token: tokenPair.accessToken,
        body: {
          organizationId: authUser?.organizationId ?? driver.id,
          driverId: driver.id,
          vehicleId: driver.vehicle?.id,
          type: expenseForm.type,
          amount: Number(expenseForm.amount),
          date: new Date().toISOString(),
          description: expenseForm.description,
        },
      });

      setExpenseForm({
        type: ExpenseType.FUEL,
        amount: '0',
        description: '',
      });
      await bootstrapSession(tokenPair);
    } catch (expenseError) {
      setError(
        expenseError instanceof Error
          ? expenseError.message
          : 'Không thể tạo chi phí',
      );
    } finally {
      setLoading(false);
    }
  }

  async function signOut() {
    window.localStorage.removeItem('fleetcare.accessToken');
    window.localStorage.removeItem('fleetcare.refreshToken');
    setTokenPair(null);
    setAuthUser(null);
    setDriver(null);
    setOrders([]);
    setLocations([]);
    setExpenses([]);
  }

  if (!tokenPair) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-10 text-white">
        <div className="mx-auto max-w-md">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
              FleetCare Driver
            </p>
            <h1 className="mt-3 text-2xl font-semibold">Đăng nhập tài xế</h1>
            <p className="mt-2 text-sm text-slate-300">
              Dùng tài khoản demo để vào luồng vận hành thật.
            </p>

            <form className="mt-6 space-y-4" onSubmit={handleLogin}>
              <Field
                label="Email"
                value={loginEmail}
                onChange={setLoginEmail}
                type="email"
              />
              <Field
                label="Mật khẩu"
                value={loginPassword}
                onChange={setLoginPassword}
                type="password"
              />
              <button type="submit" className="w-full rounded-xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950" disabled={loading}>
                {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
              </button>
            </form>

            {error ? <p className="mt-4 text-sm text-red-300">{error}</p> : null}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-4 text-white">
      <div className="mx-auto max-w-4xl space-y-4">
        <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-5 shadow-2xl shadow-slate-950/40">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
                Chuyến hiện tại
              </p>
              <h1 className="mt-2 text-2xl font-semibold">
                {driver?.name ?? authUser?.name ?? 'Tài xế'}
              </h1>
              <p className="mt-1 text-sm text-slate-300">
                {driver?.vehicle?.plateNumber ?? 'Chưa có xe'} ·{' '}
                {driver?.vehicle?.vehicleType ?? 'Chưa phân công'}
              </p>
            </div>
            <button
              type="button"
              onClick={signOut}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white"
            >
              Đăng xuất
            </button>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <QuickStat label="Chuyến đang chạy" value={activeOrder ? '1' : '0'} />
            <QuickStat
              label="GPS gần nhất"
              value={locations[0]?.timestamp ? 'Đã gửi' : 'Chưa có'}
            />
            <QuickStat label="Chi phí" value={expenses.length.toString()} />
          </div>
        </header>

        {error ? (
          <div className="rounded-2xl border border-red-300 bg-red-50 p-4 text-red-900">
            {error}
          </div>
        ) : null}

        <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900 p-5 text-white">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-400">Chuyến hiện tại</p>
                <h2 className="mt-1 text-xl font-semibold">
                  {activeOrder ? activeOrder.id.slice(0, 10).toUpperCase() : 'Chưa có chuyến'}
                </h2>
              </div>
              {activeOrder ? <StatusPill status={activeOrder.status} /> : null}
            </div>

            {activeOrder ? (
              <div className="mt-5 space-y-3 text-sm">
                <DetailRow label="Điểm lấy hàng" value={activeOrder.pickupLocation?.name ?? 'Chưa có'} />
                <DetailRow label="Điểm giao hàng" value={activeOrder.deliveryLocation?.name ?? 'Chưa có'} />
                <DetailRow label="Lịch chạy" value={formatDateTime(activeOrder.scheduledTime ?? new Date().toISOString())} />
                <DetailRow label="Ghi chú" value={activeOrder.notes ?? 'Không có'} />
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-400">Không có chuyến hiện tại.</p>
            )}

            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {activeOrder
                ? getNextStatuses(activeOrder.status).map((status) => (
                    <button
                      key={status}
                      onClick={() => updateTripStatus(status)}
                      disabled={loading}
                      className="rounded-xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950"
                    >
                      Sang {status}
                    </button>
                  ))
                : null}
              <button
                type="button"
                onClick={shareGps}
                disabled={loading}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-semibold text-white"
              >
                Gửi GPS hiện tại
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900 p-5 text-white">
            <h2 className="text-xl font-semibold">Chi phí nhanh</h2>
            <form className="mt-4 space-y-3" onSubmit={submitExpense}>
              <label className="block">
                <span className="mb-1 block text-sm text-slate-300">Loại</span>
                <select
                  value={expenseForm.type}
                  onChange={(event) =>
                    setExpenseForm((current) => ({
                      ...current,
                      type: event.currentTarget.value as ExpenseType,
                    }))
                  }
                  className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 text-white outline-none"
                >
                  {Object.values(ExpenseType).map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <Field
                label="Số tiền"
                value={expenseForm.amount}
                onChange={(value) =>
                  setExpenseForm((current) => ({ ...current, amount: value }))
                }
                type="number"
              />
              <label className="block">
                <span className="mb-1 block text-sm text-slate-300">Ghi chú</span>
                <textarea
                  value={expenseForm.description}
                  onChange={(event) =>
                    setExpenseForm((current) => ({
                      ...current,
                      description: event.currentTarget.value,
                    }))
                  }
                  className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 text-white outline-none"
                  rows={4}
                />
              </label>
              <button type="submit" className="w-full rounded-xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950" disabled={loading}>
                Gửi chi phí
              </button>
            </form>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900 p-5 text-white">
            <h2 className="text-xl font-semibold">Lịch sử chuyến</h2>
            <div className="mt-4 space-y-3">
              {tripHistory.map((order) => (
                <div key={order.id} className="rounded-2xl border border-white/10 bg-slate-800 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-semibold">{order.id.slice(0, 12).toUpperCase()}</p>
                    <StatusPill status={order.status} />
                  </div>
                  <p className="mt-2 text-sm text-slate-300">
                    {order.pickupLocation?.name ?? 'Chưa có'} to{' '}
                    {order.deliveryLocation?.name ?? 'Chưa có'}
                  </p>
                </div>
              ))}
              {tripHistory.length === 0 ? (
                <p className="text-sm text-slate-400">Chưa có lịch sử chuyến.</p>
              ) : null}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900 p-5 text-white">
            <h2 className="text-xl font-semibold">Vị trí gần nhất</h2>
            <div className="mt-4 space-y-3">
              {locations.slice(0, 5).map((location) => (
                <div key={location.id} className="rounded-2xl border border-white/10 bg-slate-800 p-4">
                  <p className="font-semibold">
                    {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
                  </p>
                  <p className="mt-1 text-sm text-slate-300">
                    {formatDateTime(location.timestamp)} · {location.sourceType}
                  </p>
                </div>
              ))}
              {locations.length === 0 ? (
                <p className="text-sm text-slate-400">Chưa có GPS được gửi.</p>
              ) : null}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function Field({
  label,
  value,
  onChange,
  type,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm text-slate-300">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
        className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 text-white outline-none"
      />
    </label>
  );
}

function QuickStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
      <p className="mt-2 text-xl font-semibold">{value}</p>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const tone =
    status === DispatchOrderStatus.COMPLETED
      ? 'bg-emerald-400 text-slate-950'
      : status === DispatchOrderStatus.CANCELLED
        ? 'bg-red-400 text-slate-950'
        : status === DispatchOrderStatus.IN_TRANSIT
          ? 'bg-cyan-400 text-slate-950'
          : 'bg-white/10 text-white';

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${tone}`}>
      {status}
    </span>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-2 last:border-b-0">
      <span className="text-slate-400">{label}</span>
      <span className="max-w-[220px] text-right font-medium">{value}</span>
    </div>
  );
}

async function fetchJson<T>(
  path: string,
  options?: {
    method?: string;
    token?: string;
    body?: unknown;
  },
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: options?.method ?? 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(options?.token ? { Authorization: `Bearer ${options.token}` } : {}),
    },
    body: options?.body ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return (await response.json()) as T;
}

function getCurrentPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Trình duyệt không hỗ trợ GPS'));
      return;
    }

    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 15000,
    });
  });
}

function formatDateTime(value: string): string {
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value));
}
