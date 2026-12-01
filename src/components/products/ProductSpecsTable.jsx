export default function ProductSpecsTable({ specifications = {} }) {
  const entries = Object.entries(specifications);
  if (entries.length === 0) return null;

  return (
    <div className="overflow-hidden border border-[#D5DCE4]">
      <div className="border-b border-[#D5DCE4] bg-[#ECEFF3] px-4 py-2.5">
        <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0B2239]">
          Technical Parameters &amp; Verification Fields
        </h2>
      </div>
      <dl className="divide-y divide-[#ECEFF3] bg-white">
        {entries.map(([key, value]) => (
          <div
            key={key}
            className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-12 sm:gap-4"
          >
            <dt className="font-mono text-xs font-medium text-[#475569] sm:col-span-5">
              {key}
            </dt>
            <dd className="text-sm text-[#0B2239] sm:col-span-7">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
