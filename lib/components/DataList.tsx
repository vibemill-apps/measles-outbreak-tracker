"use client";

interface DataItem {
  label: string;
  value: number | string;
  detail: string;
  source: string;
}

interface DataListProps {
  items: DataItem[];
  onCite: (quote: string, source: string) => void;
}

export default function DataList({ items, onCite }: DataListProps) {
  return (
    <dl className="space-y-6">
      {items.map((item, idx) => (
        <div key={idx} className="flex items-start gap-4">
          <div className="min-w-0 flex-1">
            <dt className="text-lg font-semibold font-sans text-stone-800">
              {item.label}
            </dt>
            <dd
              className="text-3xl font-black text-rose-700 mt-1 cursor-pointer hover:underline decoration-rose-300"
              onClick={() =>
                onCite(
                  `${item.label}: ${item.value} — ${item.detail}`,
                  item.source
                )
              }
            >
              {typeof item.value === "number"
                ? item.value.toLocaleString()
                : item.value}
            </dd>
            <p className="text-sm text-stone-500 mt-1">{item.detail}</p>
          </div>
        </div>
      ))}
    </dl>
  );
}
