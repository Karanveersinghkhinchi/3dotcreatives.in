import type { Metric } from '@/data/types';

interface DataRequiredProps {
  label?: string;
  className?: string;
  inline?: boolean;
}

/**
 * DATA REQUIRED placeholder.
 * Renders a visible, intentional signal that data is missing.
 * Never hidden, never replaced with a fabricated number.
 */
export function DataRequired({ label, className = '', inline = false }: DataRequiredProps) {
  if (inline) {
    return (
      <span
        className={`data-req ${className}`}
        title="This metric requires verified data before it can be displayed"
        aria-label={`Data required${label ? ': ' + label : ''}`}
      >
        {label ? `${label} — DATA REQUIRED` : 'DATA REQUIRED'}
      </span>
    );
  }

  return (
    <div
      className={`data-req ${className}`}
      title="This metric requires verified data before it can be displayed"
      aria-label={`Data required${label ? ': ' + label : ''}`}
    >
      {label ? `${label} — DATA REQUIRED` : 'DATA REQUIRED'}
    </div>
  );
}

/**
 * Renders a Metric — either the verified value or a DataRequired placeholder.
 * This is the core data integrity mechanism: verified=false → never displays as fact.
 */
export function MetricDisplay({
  metric,
  className = '',
  valueClassName = '',
}: {
  metric: Metric;
  className?: string;
  valueClassName?: string;
}) {
  if (!metric.verified) {
    return <DataRequired label={metric.label} className={className} />;
  }

  return (
    <div className={className}>
      <span className={`cs-metric__number ${valueClassName}`}>{metric.value}</span>
      {metric.context && (
        <span className="cs-metric__sublabel">{metric.context.toUpperCase()}</span>
      )}
    </div>
  );
}
