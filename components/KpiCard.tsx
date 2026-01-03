type KpiCardProps = {
  label: string;
  value: string | number;
  helper?: string;
  badge?: string;
};

export default function KpiCard({
  label,
  value,
  helper,
  badge,
}: KpiCardProps) {
  return (
    <div className="rounded-3xl bg-white/90 backdrop-blur p-6 shadow-lg hover:shadow-2xl transition">
      <p className="text-sm uppercase tracking-wide text-gray-500">
        {label}
      </p>

      <p className="mt-3 text-4xl font-bold text-black">
        {value}
      </p>

      {helper && (
        <p className="mt-2 text-xs text-gray-500">
          {helper}
        </p>
      )}

      {badge && (
        <span className="inline-block mt-3 rounded-full bg-yellow-300 px-3 py-1 text-xs font-semibold text-black">
          {badge}
        </span>
      )}
    </div>
  );
}
