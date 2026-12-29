
// import { useState } from "react";
// import { ArrowRight, Play, MessageCircle } from "lucide-react";
// import IntroAnimation from "../components/IntroAnimation";

// const SEEN = "softcrowd-intro-seen";

// function shouldPlay() {
//   if (typeof window === "undefined") return false;
//   if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;

//   if (import.meta.env.DEV) return true;

//   try {
//     return !sessionStorage.getItem(SEEN);
//   } catch {
//     return true;
//   }
// }

// const STYLES = `
// .j-form {
//   animation: j-in .9s cubic-bezier(.16,1,.3,1) both;
// }
// .j-float {
//   animation: j-float 6s ease-in-out infinite;
// }
// .j-light {
//   stroke-dasharray: 60 940;
//   animation: j-light 4s linear infinite;
// }
// .hero-glow {
//   animation: hero-glow 7s ease-in-out infinite alternate;
// }
// @keyframes j-in {
//   from { opacity:0; transform:translateY(50px); }
//   to { opacity:1; transform:none; }
// }
// @keyframes j-float {
//   50% { transform:translateY(-14px) rotate(2deg); }
// }
// @keyframes j-light {
//   from { stroke-dashoffset:1000; }
//   to { stroke-dashoffset:0; }
// }
// @keyframes hero-glow {
//   from { transform:scale(.95); opacity:.35; }
//   to { transform:scale(1.08); opacity:.7; }
// }
// @media (prefers-reduced-motion: reduce) {
//   .j-form, .j-float, .j-light, .hero-glow {
//     animation:none;
//   }
//   .j-light { display:none; }
// }
// `;

// const BUBBLE =
//   "M-105-55H75Q115-55 115-15V15Q115 55 75 55H-75L-118 76L-105 30Z";

// function Extrude({ d, side, face }) {
//   return (
//     <>
//       {Array.from({ length: 12 }, (_, i) => (
//         <path
//           key={i}
//           d={d}
//           fill={side}
//           transform={`translate(${12 - i} ${12 - i})`}
//         />
//       ))}
//       <path d={d} fill={face} stroke="#ffffff" strokeOpacity=".8" />
//     </>
//   );
// }

// function Journey({ id, box, ribbon, points, play, className }) {
//   const forms = [
//     {
//       name: "Customer message",
//       art: (
//         <>
//           <Extrude d={BUBBLE} side="#b5dcc6" face="#ffffff" />
//           <text
//             y="6"
//             textAnchor="middle"
//             fontSize="18"
//             fontWeight="700"
//             fill="#172B25"
//           >
//             Can I visit tomorrow?
//           </text>
//         </>
//       ),
//     },
//     {
//       name: "AI response",
//       art: (
//         <>
//           <circle r="82" fill={`url(#${id}-orb)`} />
//           <ellipse
//             rx="125"
//             ry="34"
//             fill="none"
//             stroke="#25D366"
//             strokeWidth="4"
//             transform="rotate(-18)"
//           />
//           <text
//             y="-4"
//             textAnchor="middle"
//             fontSize="36"
//             fontWeight="800"
//             fill="#fff"
//           >
//             AI
//           </text>
//           <text y="28" textAnchor="middle" fontSize="15" fill="#fff">
//             Yes, 11 am is free.
//           </text>
//         </>
//       ),
//     },
//     {
//       name: "Lead captured",
//       art: (
//         <>
//           <Extrude
//             d="M0-70A70 70 0 1 1-.1-70Z"
//             side="#128C7E"
//             face={`url(#${id}-mint)`}
//           />
//           <circle cy="-16" r="21" fill="#075E54" />
//           <path
//             d="M-38 42Q-34 10 0 10T38 42Q0 66-38 42Z"
//             fill="#075E54"
//           />
//         </>
//       ),
//     },
//     {
//       name: "Appointment confirmed",
//       art: (
//         <g transform="rotate(-7)">
//           <Extrude
//             d="M-75-72H75Q88-72 88-59V68Q88 81 75 81H-75Q-88 81-88 68V-59Q-88-72-75-72Z"
//             side="#03352f"
//             face="#ffffff"
//           />
//           <path
//             d="M-88-34V-59Q-88-72-75-72H75Q88-72 88-59V-34Z"
//             fill="#075E54"
//           />
//           <text
//             y="-46"
//             textAnchor="middle"
//             fontSize="17"
//             fontWeight="700"
//             fill="#fff"
//           >
//             Tomorrow
//           </text>
//           <text
//             y="28"
//             textAnchor="middle"
//             fontSize="44"
//             fontWeight="800"
//             fill="#172B25"
//           >
//             11:00
//           </text>
//           <path
//             d="M-18 52l12 12 25-26"
//             fill="none"
//             stroke="#25D366"
//             strokeWidth="8"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           />
//         </g>
//       ),
//     },
//   ];

//   return (
//     <svg
//       viewBox={box}
//       className={className}
//       role="img"
//       aria-label="Customer message, AI response, captured lead and confirmed appointment"
//     >
//       <defs>
//         <radialGradient id={`${id}-orb`} cx=".32" cy=".28" r=".85">
//           <stop offset="0" stopColor="#d5ffe4" />
//           <stop offset=".35" stopColor="#25D366" />
//           <stop offset="1" stopColor="#075E54" />
//         </radialGradient>

//         <linearGradient id={`${id}-mint`} x1="0" y1="0" x2="1" y2="1">
//           <stop offset="0" stopColor="#ffffff" />
//           <stop offset="1" stopColor="#a9ecc3" />
//         </linearGradient>
//       </defs>

//       <path
//         d={ribbon}
//         fill="none"
//         stroke="#128C7E"
//         strokeOpacity=".18"
//         strokeWidth="46"
//         strokeLinecap="round"
//         transform="translate(0 16)"
//       />

//       <path
//         d={ribbon}
//         fill="none"
//         stroke="#bdecd0"
//         strokeWidth="38"
//         strokeLinecap="round"
//       />

//       <path
//         d={ribbon}
//         fill="none"
//         stroke="#25D366"
//         strokeWidth="7"
//         strokeLinecap="round"
//         pathLength="1000"
//         className="j-light"
//       />

//       {play &&
//         forms.map((form, i) => (
//           <g key={form.name} transform={`translate(${points[i]})`}>
//             <g
//               className="j-form"
//               style={{ animationDelay: `${0.2 + i * 0.3}s` }}
//             >
//               <g
//                 className="j-float"
//                 style={{ animationDelay: `${-i * 1.5}s` }}
//               >
//                 {form.art}
//               </g>

//               <text
//                 y="128"
//                 textAnchor="middle"
//                 fontSize="19"
//                 fontWeight="700"
//                 fill="#075E54"
//               >
//                 {form.name}
//               </text>
//             </g>
//           </g>
//         ))}
//     </svg>
//   );
// }

// export default function Hero() {
//   const [intro, setIntro] = useState(shouldPlay);

//   const finish = () => {
//     try {
//       sessionStorage.setItem(SEEN, "1");
//     } catch {
//       // Storage blocked
//     }

//     setIntro(false);
//   };

//   return (
//     <section
//       id="home"
//       aria-labelledby="hero-title"
//       className="relative isolate overflow-hidden bg-[#F7FBF8] pb-14 pt-28 text-[#172B25] sm:pt-32 lg:min-h-[760px] lg:pb-16"
//     >
//       <style>{STYLES}</style>

//       {intro && <IntroAnimation onDone={finish} />}

//       {/* Background decoration */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -right-40 -top-32 h-[550px] w-[550px] rounded-full bg-[#25D366]/10 blur-[100px]"
//       />

//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full bg-[#128C7E]/10 blur-[100px]"
//       />

//       <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
//         {/* Top label */}
//         <div className="relative z-10 mb-7 inline-flex items-center gap-2 rounded-full border border-[#25D366]/30 bg-white/80 px-4 py-2 shadow-sm backdrop-blur-sm">
//           <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366]/15 text-[#075E54]">
//             <MessageCircle size={16} />
//           </span>

//           <span className="text-xs font-bold tracking-[0.12em] text-[#075E54] sm:text-sm">
//             WHATSAPP AI AUTOMATION
//           </span>
//         </div>

//         {/* Main heading */}
//         <div className="relative z-10 max-w-[760px]">
//           <h1
//             id="hero-title"
//             className="text-[clamp(2.7rem,5.4vw,5rem)] font-black leading-[1.04] tracking-[-0.055em] text-[#172B25]"
//           >
//             Every Message
//             <span className="mt-1 block text-[#075E54]">
//               Is An Opportunity.
//             </span>
//           </h1>

//           <p className="mt-6 max-w-[590px] text-base leading-8 text-[#172B25]/70 sm:text-lg">
//             Turn everyday WhatsApp conversations into meaningful customer
//             connections. Automate replies, capture leads and manage
//             appointments with intelligent AI.
//           </p>

//           {/* CTA buttons */}
//           <div className="mt-8 flex flex-wrap items-center gap-4">
//             <a
//               href="#contact"
//               className="group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full bg-[#075E54] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(7,94,84,0.2)] transition duration-300 hover:-translate-y-1 hover:bg-[#064d46] hover:shadow-[0_16px_35px_rgba(7,94,84,0.28)]"
//             >
//               Get Started Today
//               <ArrowRight
//                 aria-hidden="true"
//                 className="h-4 w-4 transition-transform group-hover:translate-x-1"
//               />
//             </a>

//             <a
//               href="#demo"
//               className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full border border-[#075E54]/20 bg-white px-7 py-3.5 text-sm font-bold text-[#075E54] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#25D366] hover:bg-[#25D366]/10"
//             >
//               <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366]/20">
//                 <Play className="h-3.5 w-3.5 fill-[#075E54]" />
//               </span>
//               Explore Demo
//             </a>
//           </div>

//           {/* Languages */}
//           <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-[#128C7E]">
//             <span>Available in</span>
//             <span className="text-[#172B25]/25">|</span>
//             <span>English</span>
//             <span className="text-[#172B25]/25">|</span>
//             <span>Hindi</span>
//             <span className="text-[#172B25]/25">|</span>
//             <span>Marathi</span>
//             <span className="text-[#172B25]/25">|</span>
//             <span>Hinglish</span>
//           </div>
//         </div>

//         {/* Desktop journey illustration */}
//         <div className="pointer-events-none absolute inset-x-0 top-[90px] hidden lg:block">
//           <div className="hero-glow absolute right-0 top-0 h-[490px] w-[650px] rounded-full bg-[#25D366]/10 blur-[85px]" />

//           <Journey
//             id="wide"
//             play={!intro}
//             box="0 0 1200 720"
//             ribbon="M-40 640C90 640 90 560 170 560S380 560 480 500S620 320 740 350S900 200 1040 150S1180 80 1260 40"
//             points={["170 540", "480 480", "740 330", "1040 145"]}
//             className="relative ml-auto w-[78%] max-w-[920px]"
//           />
//         </div>

//         {/* Mobile journey illustration */}
//         <div className="relative z-0 mt-10 lg:hidden">
//           <div className="absolute inset-0 rounded-full bg-[#25D366]/10 blur-[70px]" />

//           <Journey
//             id="tall"
//             play={!intro}
//             box="0 0 390 1150"
//             ribbon="M-30 60C200 60 280 90 270 190S100 320 110 440S280 570 270 690S130 800 140 930S250 1100 420 1100"
//             points={["200 140", "150 430", "250 690", "160 930"]}
//             className="relative mx-auto w-full max-w-[390px]"
//           />
//         </div>

//         {/* Bottom slogan */}
//         <div className="relative z-10 mt-8 border-t border-[#075E54]/10 pt-6 lg:mt-12">
//           <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
//             <p className="text-sm font-medium text-[#172B25]/55">
//               Smarter conversations. Better customer experiences.
//             </p>

//             <p className="text-xl font-extrabold tracking-tight text-[#075E54] sm:text-2xl">
//               Engage. Convert. Grow!
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


import { useEffect, useState } from "react";

const chats = {
  English: ["Hi, do you guide for MPSC?", "Yes! We guide for MPSC, Police, Banking and more. Would you like a counselling call?", "Yes, tomorrow", "Noted. Our team will call you tomorrow."],
  "हिन्दी": ["क्या MPSC की तैयारी में मदद मिलेगी?", "जी हाँ! MPSC, Police, Banking और अन्य exams की जानकारी मिलेगी। क्या आप counselling call चाहेंगे?", "हाँ, कल", "ठीक है। हमारी team कल आपको call करेगी।"],
  "मराठी": ["MPSC साठी मार्गदर्शन मिळेल का?", "हो! MPSC, Police, Banking आणि इतर exams बद्दल माहिती मिळेल. Counselling call हवा आहे का?", "हो, उद्या", "नोंद झाली. आमची team उद्या call करेल."],
};

const CSS = `
.jv-in{animation:jv-in .5s cubic-bezier(.2,.9,.3,1.2) both}
.jv-up{animation:jv-in .8s ease both}
@keyframes jv-in{from{opacity:0;transform:translateY(18px) scale(.96)}}
@media (prefers-reduced-motion:reduce){.jv-in,.jv-up{animation:none}}
`;

export default function Hero() {
  const [lang, setLang] = useState("English");
  const [shown, setShown] = useState(1);

  useEffect(() => {
    if (shown >= 4) return;
    const t = setTimeout(() => setShown((n) => n + 1), 1100);
    return () => clearTimeout(t);
  }, [shown, lang]);

  return (
    <section id="home" className="overflow-hidden bg-[#06362f] pb-20 pt-32 text-white">
      <style>{CSS}</style>
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="jv-up">
          <h1 className="text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-7xl">
            Jeeva AI answers every WhatsApp enquiry
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">
            AI-powered enquiry and counselling in English, Hindi and Marathi. Capture leads, follow up and let your staff take over when needed.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#contact" className="rounded-full bg-[#25D366] px-8 py-4 font-bold text-[#06362f] transition hover:-translate-y-1">Book a demo</a>
            <a href="#demo" className="rounded-full border border-white/30 px-8 py-4 font-bold transition hover:bg-white/10">Try the chat</a>
          </div>
          <p className="mt-10 text-sm text-white/60">Used by Pratham Foundation. Built by Softcrowd Technologies.</p>
        </div>

        <div className="mx-auto w-full max-w-sm">
          <div className="mb-4 flex justify-center gap-2" aria-label="Choose chat language">
            {Object.keys(chats).map((l) => (
              <button key={l} aria-pressed={l === lang} onClick={() => { setLang(l); setShown(1); }}
                className={`rounded-full px-4 py-2 text-sm font-bold transition ${l === lang ? "bg-white text-[#06362f]" : "bg-white/10 hover:bg-white/20"}`}>
                {l}
              </button>
            ))}
          </div>
          <div className="overflow-hidden rounded-[2rem] border-8 border-[#031f1b] bg-[#efeae2] shadow-2xl">
            <div className="bg-[#075E54] px-5 py-4">
              <p className="font-bold">Pratham Foundation</p>
              <p className="text-xs text-white/70">Jeeva AI sample chat</p>
            </div>
            <div className="flex h-[360px] flex-col justify-end gap-3 p-4 text-sm leading-6 text-[#172B25]">
              {chats[lang].slice(0, shown).map((m, i) => (
                <p key={lang + i} className={`jv-in max-w-[85%] rounded-2xl px-4 py-2 shadow-sm ${i % 2 ? "self-start bg-white" : "self-end bg-[#d9fdd3]"}`}>{m}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}