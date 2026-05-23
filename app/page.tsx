"use client";

import { article, timelineEvents, keyFigures } from "@/lib/data";
import CitationModal from "@/lib/components/CitationModal";
import Timeline from "@/lib/components/Timeline";
import DataList from "@/lib/components/DataList";
import { useState } from "react";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ quote: "", source: "" });

  const openModal = (quote: string, source: string) => {
    setModalContent({ quote, source });
    setModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900 font-serif">
      <article className="max-w-[640px] mx-auto px-6 py-16 space-y-12">
        {/* Hero */}
        <header className="space-y-6">
          <h1 className="text-5xl font-bold leading-tight font-sans">
            {article.headline}
          </h1>
          <p className="text-xl italic text-stone-600">{article.subtitle}</p>
          <div className="flex items-baseline space-x-2">
            <span
              className="text-8xl font-black text-rose-700 cursor-pointer hover:underline decoration-rose-300"
              onClick={() =>
                openModal(
                  `As of ${article.date}, ${article.deaths} have died, mostly children.`,
                  "NPR, May 24, 2026"
                )
              }
            >
              {article.deaths.toLocaleString()}
            </span>
            <span className="text-2xl text-stone-500 font-sans">
              children dead
            </span>
          </div>
          <p className="text-lg leading-relaxed">{article.lede}</p>
        </header>

        {/* Narrative */}
        <div className="space-y-6 text-lg leading-relaxed">
          <p>
            The outbreak, which began quietly in rural communities in late 2025, has spiraled into
            what health officials describe as one of the worst measles crises in the country&rsquo;s
            recent history. By April 2026, the death toll had climbed to 312, up from 98 in March.
            As of {article.date}, at least {article.deaths} had died&mdash;overwhelmingly children
            under five. &ldquo;We&rsquo;ve been crying out loud about this from the beginning, but it
            has been a silent situation,&rdquo; says Hasina Rahman, a mother from a village outside
            Dhaka who lost her two-year-old daughter to the disease.
          </p>
          <p>
            The true number of cases remains uncertain. The Ministry of Health has reported more than
            8,000 suspected infections, though many believe the figure is higher due to underreporting
            in hard-to-reach areas. Dr. Reaz Mobarok, a senior professor and head of the High
            Dependency and Critical Care Unit at DNCC Hospital in Dhaka, told reporters:
            &ldquo;We are seeing children arrive in critical condition, often after days of
            travel.&rdquo; The country&rsquo;s immunization rate, already below the 95% threshold
            needed for herd immunity, dropped further during the pandemic, leaving a generation
            vulnerable.
          </p>
          <p>
            International attention has been scant. While global health agencies have issued alerts,
            funding for emergency vaccination campaigns remains limited. &ldquo;The world is
            virtually ignoring this,&rdquo; said a senior official at the World Health Organization
            who requested anonymity. &ldquo;We are watching a preventable tragedy unfold.&rdquo;
          </p>
        </div>

        {/* Sparse data section */}
        <section className="space-y-8 border-t border-stone-200 pt-8">
          <h2 className="text-2xl font-bold font-sans">How the outbreak grew</h2>
          <Timeline events={timelineEvents} onCite={openModal} />

          <h2 className="text-2xl font-bold font-sans pt-4">Key figures at a glance</h2>
          <DataList items={keyFigures} onCite={openModal} />
        </section>

        {/* Hidden interactive: click any figure number to see source */}
      </article>

      {modalOpen && (
        <CitationModal
          quote={modalContent.quote}
          source={modalContent.source}
          onClose={() => setModalOpen(false)}
        />
      )}
    </main>
  );
}
