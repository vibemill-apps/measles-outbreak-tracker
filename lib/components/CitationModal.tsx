"use client";

interface CitationModalProps {
  quote: string;
  source: string;
  onClose: () => void;
}

export default function CitationModal({ quote, source, onClose }: CitationModalProps) {
  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-lg italic text-stone-800">&ldquo;{quote}&rdquo;</p>
        <p className="text-sm text-stone-500 font-sans">Source: {source}</p>
        <button
          onClick={onClose}
          className="mt-2 px-4 py-2 bg-stone-100 hover:bg-stone-200 rounded text-sm font-sans transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
}
