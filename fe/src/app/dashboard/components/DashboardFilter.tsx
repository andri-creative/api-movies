interface DashboardFilterProps {
  value: {
    startDate: string | null;
    endDate: string | null;
  };
  onChange: (value: {
    startDate: string | null;
    endDate: string | null;
  }) => void;
}

export function DashboardFilter({ value, onChange }: DashboardFilterProps) {
  return (
    <div className="flex flex-wrap gap-4 items-end rounded-lg border p-4">
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">Start Date</label>
        <input
          type="date"
          className="border rounded px-3 py-2"
          value={value.startDate ?? ""}
          onChange={(e) => onChange({ ...value, startDate: e.target.value })}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">End Date</label>
        <input
          type="date"
          className="border rounded px-3 py-2"
          value={value.endDate ?? ""}
          onChange={(e) => onChange({ ...value, endDate: e.target.value })}
        />
      </div>
    </div>
  );
}
