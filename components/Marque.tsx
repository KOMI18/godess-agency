"use client";

const items = [
  "Personal Branding",
  "Influence Stratégique",
  "Indice d'Influence Africaine™",
  "Image d'Élite",
  "Héritage",
  "Pouvoir",
  "Panafricain",
  "Leadership",
  "Autorité",
  "Visibilité",
];

interface MarqueeTrackProps {
  reverse?: boolean;
  speed?: string;
}

function MarqueeTrack({ reverse = false, speed = "30s" }: MarqueeTrackProps) {
  // Double the items to create seamless loop
  const doubled = [...items, ...items];

  return (
    <div className="flex overflow-hidden">
      <div
        className="flex gap-0 whitespace-nowrap"
        style={{
          animation: `marquee${reverse ? "Reverse" : ""} ${speed} linear infinite`,
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 px-10 text-[0.65rem] font-medium tracking-[0.25em] uppercase text-white/30"
          >
            {item}
            <span className="inline-block w-1 h-1 bg-[#C9A84C] flex-shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <>
      {/* Keyframes injected via style tag */}
      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeReverse {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>

      <div className="border-t border-b border-white/[0.06] bg-[#111] overflow-hidden">
        {/* Top track — left to right */}
        <div className="py-3 border-b border-white/[0.04]">
          <MarqueeTrack speed="35s" />
        </div>

        {/* Bottom track — right to left (slower, subtler) */}
        <div className="py-3">
          <MarqueeTrack reverse speed="50s" />
        </div>
      </div>
    </>
  );
}