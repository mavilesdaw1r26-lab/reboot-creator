import { STATUS_META } from '../data/devices';

export default function StatusBadge({ status }) {
  const meta = STATUS_META[status] || { variant: 'default' };

  return (
    <span className={`status-badge status-${meta.variant}`}>
      <span className="status-dot" aria-hidden="true"></span>
      {status}
    </span>
  );
}
