import { Search } from 'lucide-react';

const STATUS_OPTIONS = [
  { value: '', label: 'All Status' },
  { value: 'open', label: 'Open' },
  { value: 'paid', label: 'Paid' },
  { value: 'cancelled', label: 'Cancelled' },
];

export default function ReportFilters({
  filters,
  onChange,
  onApply,
  showStatus = false,
  isLoading = false,
}) {
  function set(field, value) {
    onChange({ ...filters, [field]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    onApply();
  }

  return (
    <form
      action="/reports"
      method="get"
      onSubmit={handleSubmit}
      className="bg-base-100 border border-base-300 rounded-2xl p-4 mb-6
            flex flex-wrap gap-3 items-end">
      <div className="form-control gap-1">
        <label htmlFor="report-date-from" className="label py-0">
          <span className="label-text text-xs font-medium">From</span>
        </label>
        <input
          id="report-date-from"
          name="date_from"
          type="date"
          className="input input-sm input-bordered rounded-xl"
          value={filters.date_from}
          onChange={(event) => set('date_from', event.target.value)}
          required
        />
      </div>

      <div className="form-control gap-1">
        <label htmlFor="report-date-to" className="label py-0">
          <span className="label-text text-xs font-medium">To</span>
        </label>
        <input
          id="report-date-to"
          name="date_to"
          type="date"
          className="input input-sm input-bordered rounded-xl"
          value={filters.date_to}
          onChange={(event) => set('date_to', event.target.value)}
          required
        />
      </div>

      {showStatus && (
        <div className="form-control gap-1">
          <label htmlFor="report-status" className="label py-0">
            <span className="label-text text-xs font-medium">Status</span>
          </label>
          <select
            id="report-status"
            name="status"
            className="select select-sm select-bordered rounded-xl w-36"
            value={filters.status}
            onChange={(event) => set('status', event.target.value)}>
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="btn btn-sm btn-primary rounded-xl gap-2 ml-auto">
        {isLoading ? (
          <span className="loading loading-spinner loading-xs" />
        ) : (
          <Search size={14} aria-hidden="true" />
        )}
        Apply
      </button>
    </form>
  );
}
