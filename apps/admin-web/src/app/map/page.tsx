'use client';

import { useSearchParams } from 'next/navigation';
import { Card } from '@fleetcare/ui';
import { SelectedVehiclePanel } from '@/components/map/selected-vehicle-panel';
import { VehicleFilterPanel } from '@/components/map/vehicle-filter-panel';
import { VehicleMap } from '@/components/map/vehicle-map';
import {
  createMapVehicleHref,
  FleetSearchParams,
  getFleetMapViewModel,
} from '@/lib/fleet-repository';

export default function MapPage() {
  const searchParams = useSearchParams();
  const query = toFleetSearchParams(searchParams);
  const {
    vehicles,
    selectedVehicle,
    filters,
    filterOptions,
    hasActiveFilters,
    summary,
    isLoading,
  } = getFleetMapViewModel(query);
  const filterStateKey = JSON.stringify(filters);
  const selectedStateKey = selectedVehicle?.id ?? 'none';

  return (
    <div className="space-y-5">
      <section className="grid gap-3 md:grid-cols-3 xl:grid-cols-5">
        {summary.map((item) => (
          <Card key={item.label} className="border border-slate-200 p-4">
            <p className="text-sm font-medium text-slate-500">{item.label}</p>
            <p className="mt-2 text-2xl font-semibold text-slate-950">
              {item.value}
            </p>
          </Card>
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[280px_minmax(0,1fr)_360px]">
        <VehicleFilterPanel
          key={filterStateKey}
          filters={filters}
          options={filterOptions}
          resultCount={vehicles.length}
          hasActiveFilters={hasActiveFilters}
        />
        <VehicleMap
          key={`${filterStateKey}:${selectedStateKey}:map`}
          vehicles={vehicles}
          selectedVehicleId={selectedVehicle?.id}
          isLoading={isLoading}
          getVehicleHref={(vehicleId) => createMapVehicleHref(vehicleId, filters)}
        />
        <SelectedVehiclePanel
          key={`${filterStateKey}:${selectedStateKey}:panel`}
          vehicle={selectedVehicle}
        />
      </section>
    </div>
  );
}

function toFleetSearchParams(
  searchParams: ReturnType<typeof useSearchParams>,
): FleetSearchParams {
  const query: FleetSearchParams = {};

  searchParams?.forEach((value, key) => {
    const existing = query[key];

    if (existing === undefined) {
      query[key] = value;
      return;
    }

    if (Array.isArray(existing)) {
      existing.push(value);
      return;
    }

    query[key] = [existing, value];
  });

  return query;
}
