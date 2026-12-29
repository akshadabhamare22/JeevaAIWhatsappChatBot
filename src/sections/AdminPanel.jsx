import { useState } from "react";

const tabs = [
  ["Dashboard", "/images/dashboard.png", "See new requests, conversations and your follow-up pipeline in one place."],
  ["Chat preview", "/images/chat-preview.png", "Try the bot’s replies before anyone receives them on WhatsApp."],
  ["Campaigns", "/images/campaigns.png", "Send approved messages to people who have agreed to receive them."],
];

export default function AdminPanel() {
  const [active, setActive] = useState(0);
  const [name, src, text] = tabs[active];

  return (
    <section id="admin-panel" className="bg-[#eef8f2] py-24 text-[#172B25]">
      <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
        <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Manage everything from one admin panel</h2>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {tabs.map(([label], i) => (
            <button key={label} aria-pressed={i === active} onClick={() => setActive(i)}
              className={`rounded-full px-6 py-3 font-bold transition ${i === active ? "bg-[#06362f] text-white" : "bg-white hover:-translate-y-1"}`}>
              {label}
            </button>
          ))}
        </div>
        <p className="mt-6 text-lg text-[#172B25]/70">{text}</p>
        <figure key={src} className="jv-pop mt-8 overflow-hidden rounded-3xl border-8 border-[#06362f] bg-white shadow-2xl">
          <img src={src} alt={`Jeeva AI ${name} screen`} className="mx-auto max-h-[620px] w-full object-contain" />
        </figure>
      </div>
    </section>
  );
}