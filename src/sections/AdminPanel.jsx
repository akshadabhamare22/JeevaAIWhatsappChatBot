
import { useState } from "react";

const tabs = [
  [
    "Dashboard",
    "/images/dashboard.png",
    "See new requests, conversations and your follow-up pipeline in one place.",
  ],
  [
    "Chat preview",
    "/images/chat-preview.png",
    "Try the bot’s replies before anyone receives them on WhatsApp.",
  ],
  [
    "Campaigns",
    "/images/campaigns.png",
    "Send approved messages to people who have agreed to receive them.",
  ],
];

export default function AdminPanel() {
  const [active, setActive] = useState(0);
  const [name, src, text] = tabs[active];

  return (
    <section
      id="admin-panel"
      className="bg-[#eef8f2] py-24 text-[#172B25]"
    >
      <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">

        {/* Section Heading */}
        <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          Manage everything from one admin panel
        </h2>

        {/* Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {tabs.map(([label], i) => (
            <button
              key={label}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`rounded-full px-6 py-3 text-sm font-bold transition ${
                i === active
                  ? "bg-[#06362f] text-white"
                  : "bg-white text-[#172B25] hover:-translate-y-1"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#172B25]/70 sm:text-base">
          {text}
        </p>

        {/* Preview Image */}
        <figure
          key={src}
          className="jv-pop mt-8 overflow-hidden rounded-3xl border-8 border-[#06362f] bg-white shadow-2xl"
        >
          <img
            src={src}
            alt={`Jeeva AI ${name} screen`}
            className="mx-auto max-h-[620px] w-full object-contain"
          />
        </figure>

      </div>
    </section>
  );
}
