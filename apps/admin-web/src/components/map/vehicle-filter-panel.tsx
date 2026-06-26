import { Button } from '@fleetcare/ui';
import {
  gpsSourceLabels,
  signalStatusLabels,
  vehicleStatusLabels,
} from '@/lib/labels';
import {
  VehicleFilterOptions,
  VehicleFilterState,
} from '@/lib/fleet-selectors';

type VehicleFilterPanelProps = {
  filters: VehicleFilterState;
  options: VehicleFilterOptions;
  resultCount: number;
  hasActiveFilters: boolean;
};

export function VehicleFilterPanel({
  filters,
  options,
  resultCount,
  hasActiveFilters,
}: VehicleFilterPanelProps) {
  return (
    <aside className="rounded-lg border border-slate-200 bg-white p-4">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-950">Bộ lọc xe</h2>
            <p className="mt-1 text-sm text-slate-500">
              {resultCount} xe khớp điều kiện hiện tại.
            </p>
          </div>
          {hasActiveFilters ? (
            <a
              href="/map"
              className="shrink-0 text-sm font-medium text-navy-700 hover:text-navy-900"
            >
              Xóa lọc
            </a>
          ) : null}
        </div>
      </div>

      <form action="/map" className="mt-5 space-y-5">
        <FilterGroup
          title="Trạng thái xe"
          name="status"
          selectedValues={filters.statuses}
          options={options.statuses.map((status) => ({
            label: vehicleStatusLabels[status],
            value: status,
          }))}
        />
        <FilterGroup
          title="Loại xe"
          name="type"
          selectedValues={filters.types}
          options={options.types.map((type) => ({ label: type, value: type }))}
        />
        <FilterGroup
          title="Tài xế"
          name="driver"
          selectedValues={filters.drivers}
          options={options.drivers.map((driver) => ({
            label: driver,
            value: driver,
          }))}
        />
        <FilterGroup
          title="Nguồn định vị"
          name="gpsSource"
          selectedValues={filters.gpsSources}
          options={options.gpsSources.map((source) => ({
            label: gpsSourceLabels[source],
            value: source,
          }))}
        />
        <FilterGroup
          title="Trạng thái tín hiệu"
          name="signalStatus"
          selectedValues={filters.signalStatuses}
          options={options.signalStatuses.map((status) => ({
            label: signalStatusLabels[status],
            value: status,
          }))}
        />

        <div className="grid gap-2 border-t border-slate-100 pt-4">
          <Button type="submit" className="w-full">
            Áp dụng bộ lọc
          </Button>
          <a
            href="/map"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Đặt lại
          </a>
        </div>
      </form>
    </aside>
  );
}

function FilterGroup({
  title,
  name,
  selectedValues,
  options,
}: {
  title: string;
  name: string;
  selectedValues: readonly string[];
  options: Array<{ label: string; value: string }>;
}) {
  return (
    <fieldset>
      <legend className="text-xs font-semibold uppercase text-slate-500">
        {title}
      </legend>
      <div className="mt-2 space-y-2">
        {options.map((option) => (
          <label
            key={option.value}
            className="flex items-center gap-2 text-sm text-slate-700"
          >
            <input
              type="checkbox"
              name={name}
              value={option.value}
              defaultChecked={selectedValues.includes(option.value)}
              className="h-4 w-4 rounded border-slate-300 text-navy-700"
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
