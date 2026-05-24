"use client";

interface TimelineEvent {
  date: string;
  event: string;
  source: string;
}

interface TimelineProps {
  events: TimelineEvent[];
  onCite: (quote: string, source: string) => void;
}

export default function Timeline({ events, onCite }: TimelineProps) {
  return (
    <div className="space-y-4">
      {events.map((evt, idx) => (
        <div key={idx} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div className="w-3 h-3 rounded-full bg-rose-600 mt-1.5" />
            {idx !== events.length - 1 && (
              <div className="w-px flex-1 bg-stone-300" />
            )}
          </div>
          <div className="pb-6 flex-1">
            <p className="text-sm font-semibold text-stone-500 font-sans">
              {evt.date}
            </p>
            <p className="text-base leading-relaxed">{evt.event}</p>
            <button
              onClick={() => onCite(evt.event, evt.source)}
              className="text-xs text-rose-600 hover:underline mt-1 font-sans"
            >
              See source
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
