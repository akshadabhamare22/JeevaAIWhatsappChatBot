import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Bot, CalendarCheck, CheckCheck, MessageCircle, UserRoundCheck } from "lucide-react";

// One object morphs through every step of the story
const STEPS = [
  { at: 0, word: "A message.", text: "Can I visit tomorrow?", Icon: MessageCircle, shape: { width: 300, height: 110, borderRadius: "36px 36px 36px 4px", background: "#ffffff", color: "#172B25" } },
  { at: 600, word: "Understood.", text: "AI", Icon: Bot, shape: { width: 170, height: 170, borderRadius: "50%", background: "#25D366", color: "#052e27" } },
  { at: 1150, word: "Answered.", text: "Yes, 11 am is free.", Icon: CheckCheck, shape: { width: 320, height: 110, borderRadius: "36px 36px 4px 36px", background: "#075E54", color: "#ffffff" } },
  { at: 1750, word: "A lead.", text: "Lead captured", Icon: UserRoundCheck, shape: { width: 200, height: 200, borderRadius: "64px", background: "#ffffff", color: "#075E54" } },
  { at: 2350, word: "A booking.", text: "Tomorrow, 11:00", Icon: CalendarCheck, shape: { width: 250, height: 210, borderRadius: "28px", background: "#128C7E", color: "#ffffff" } },
];
const BRAND_AT = 2900;
const LEAVE_AT = 3750;
const END_AT = 4150;

const STYLES = `
@keyframes m-word { from { opacity:0; transform: translateY(100%) skewY(8deg); } to { opacity:1; transform:none; } }
@keyframes m-in { from { opacity:0; transform: scale(.6); } to { opacity:1; transform:none; } }
@keyframes m-enter { from { opacity:0; transform: translateX(-60vw) rotateY(60deg); } to { opacity:1; transform:none; } }
.m-word { animation: m-word .4s cubic-bezier(.16,1,.3,1) both; }
.m-in { animation: m-in .35s ease both; }
.m-enter { animation: m-enter .55s cubic-bezier(.16,1,.3,1) both; }
`;

export default function IntroAnimation({ onDone }) {
  const [step, setStep] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const done = useRef(onDone);
  done.current = onDone;
  const skip = useRef(null);

  useEffect(() => {
    const root = document.getElementById("root");
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    root?.setAttribute("inert", "");
    skip.current?.focus();

    const timers = [
      ...STEPS.slice(1).map((s, i) => setTimeout(() => setStep(i + 1), s.at)),
      setTimeout(() => setStep(STEPS.length), BRAND_AT),
      setTimeout(() => setLeaving(true), LEAVE_AT),
      setTimeout(() => done.current(), END_AT),
    ];
    const onKey = (e) => e.key === "Escape" && done.current();
    window.addEventListener("keydown", onKey);

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      root?.removeAttribute("inert");
    };
  }, []);

  const current = STEPS[step];

  return createPortal(
    <div
      className={`fixed inset-0 z-[9999] grid place-items-center overflow-hidden bg-[radial-gradient(circle_at_30%_25%,#ffffff_0%,#F5FAF7_40%,#cdeeda_100%)] text-[#172B25] transition-all duration-[400ms] ${leaving ? "scale-105 opacity-0" : ""}`}
    >
      <style>{STYLES}</style>

      {current ? (
        <div className="flex flex-col items-center gap-10 [perspective:900px]">
          <div className="grid h-56 place-items-center">
            <div className="m-enter">
              <div
                className="grid max-w-[85vw] place-items-center px-5 transition-all duration-500 ease-[cubic-bezier(.7,-0.2,.2,1.3)]"
                style={{ ...current.shape, transform: `rotateX(8deg) rotateY(${step % 2 ? 14 : -14}deg)`, boxShadow: "12px 14px 0 rgba(7,94,84,.25), 0 40px 70px rgba(7,94,84,.3)" }}
              >
                <div key={step} className="m-in flex flex-col items-center gap-3 text-center">
                  <current.Icon className="h-9 w-9" />
                  <span className="text-xl font-bold">{current.text}</span>
                </div>
              </div>
            </div>
          </div>
          <p className="overflow-hidden pb-2 text-5xl font-extrabold tracking-tighter text-[#075E54] sm:text-7xl">
            <span key={step} className="m-word block">{current.word}</span>
          </p>
        </div>
      ) : (
        <div className="px-5 text-center">
          <p className="overflow-hidden text-[clamp(2.6rem,10vw,7.5rem)] font-black leading-none tracking-tighter text-[#075E54]">
            <span className="m-word block">SOFTCROWD</span>
          </p>
          <p className="m-in mt-2 text-lg font-semibold tracking-[0.4em] sm:text-3xl">TECHNOLOGIES</p>
          <p className="m-in mt-6 text-xl text-[#128C7E] sm:text-2xl">Engage. Convert. Grow!</p>
        </div>
      )}

      <button ref={skip} type="button" onClick={onDone} className="absolute bottom-6 right-6 rounded-full border border-[#075E54] bg-white px-5 py-2.5 text-sm font-semibold text-[#075E54] hover:bg-[#075E54] hover:text-white">
        Skip Intro
      </button>
    </div>,
    document.body
  );
}