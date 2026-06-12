"use client";

interface Props {
  label: string;
  value: string;
}

/** Small key/value status tile used inside the Live Release Monitor. */
export default function StatusCard({ label, value }: Props) {
  return (
    <div className="status-tile">
      <div className="k">{label}</div>
      <div className="v">{value}</div>
    </div>
  );
}
