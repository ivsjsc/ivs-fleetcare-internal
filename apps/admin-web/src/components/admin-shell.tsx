'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@fleetcare/ui';
import {
  currentOrganization,
  currentUser,
  getNavigationForRole,
  getPageTitle,
} from '@/lib/navigation';

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const navigation = getNavigationForRole(currentUser.role);
  const pageTitle = getPageTitle(pathname);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-slate-200 bg-white lg:flex lg:flex-col">
        <div className="border-b border-slate-200 px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-navy-800 text-sm font-bold text-white">
              FC
            </div>
            <div>
              <p className="text-base font-semibold text-navy-900">FleetCare</p>
              <p className="text-xs font-medium text-slate-500">
                Quản lý vận hành
              </p>
            </div>
          </div>
          <Button className="mt-5 w-full">Tạo phiếu điều xe</Button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <div className="space-y-1">
            {navigation.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    'flex items-center justify-between rounded-md border-l-4 px-3 py-2.5 text-sm font-medium transition',
                    active
                      ? 'border-navy-700 bg-navy-50 text-navy-900'
                      : 'border-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-950',
                  ].join(' ')}
                >
                  <span>{item.label}</span>
                  {item.badge ? (
                    <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs text-slate-600">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="border-t border-slate-200 px-5 py-4">
          <p className="text-xs font-semibold uppercase text-slate-400">
            Tổ chức hiện tại
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-900">
            {currentOrganization.name}
          </p>
          <p className="text-xs text-slate-500">{currentOrganization.plan}</p>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="flex min-h-16 flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between md:px-6">
            <div>
              <p className="text-xs font-semibold uppercase text-slate-400">
                FleetCare Internal
              </p>
              <h1 className="text-xl font-semibold text-slate-950">
                {pageTitle}
              </h1>
            </div>

            <div className="flex flex-1 items-center gap-3 md:max-w-3xl md:justify-end">
              <label className="min-w-0 flex-1 md:max-w-sm">
                <span className="sr-only">Tìm kiếm</span>
                <input
                  type="search"
                  placeholder="Tìm xe, tài xế, phiếu điều xe..."
                  className="h-10 w-full rounded-md border border-slate-300 bg-white px-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-navy-600 focus:ring-2 focus:ring-navy-100"
                />
              </label>
              <button
                type="button"
                className="relative h-10 w-10 rounded-md border border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50"
                aria-label="Thông báo"
              >
                !
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
              </button>
              <div className="hidden min-w-44 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 md:block">
                <p className="truncate text-xs text-slate-500">
                  {currentOrganization.name}
                </p>
                <p className="truncate text-sm font-semibold text-slate-900">
                  {currentUser.name}
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] px-4 py-6 md:px-6">
          {children}
        </main>
      </div>
    </div>
  );
}
