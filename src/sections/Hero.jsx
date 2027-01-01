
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
const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap");

.hero { width: 100%; background: #043326; overflow: hidden; }
.hero { scroll-margin-top: 84px; }
.hero__stage { position: relative; aspect-ratio: 1672 / 941; }
.hero__bg,
.hero__overlay { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.hero__bg { object-fit: cover; }
.hero__overlay { font-family: "Inter", system-ui, sans-serif; }
.hero__btn { cursor: pointer; }
.hero__btn rect { transition: filter 0.2s; }
.hero__btn:hover rect { filter: brightness(1.12); }
.hero__btn:focus-visible rect { stroke: #fff; stroke-width: 3px; }
.hero__phone { display: none; }

/* Phones: text on top, artwork below */
@media (max-width: 767px) {
  .hero__stage { aspect-ratio: 880 / 690; overflow: hidden; }
  .hero__bg { display: none; }
  .hero__overlay {
    width: 190%;              /* 1672 / 880 */
    height: auto;
    aspect-ratio: 1672 / 941;
    inset: auto;
    left: -5.7%;
    top: -19.5%;
  }
  .hero__phone { display: block; width: 100%; height: auto; }
}
`;

const BG = "/images/hero-bg.webp";
const PHONE = "/images/hero-phone.webp";

const WA = "M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2Z";
const HANDSET = "M8.6 7c.3 0 .6 0 .8.5l.9 2.1c.1.3 0 .5-.6 1.200.9 1.800 2.200 3 4 3.800.6-.7.8-1.200 1.200-1.100l2 1c.3.200.2 1.200-.4 1.900-.7.800-1.900 1-3.200.600-3.500-1.100-6.300-4.400-6.700-6.400-.3-1.500.6-2.900 1.200-3.400.3-.2.500-.2.800-.2Z";

/* textLength locks every line to the same width as the design */
function T({ x, y, w, size, weight = 400, fill = "#fff", children }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill}
      textLength={w} lengthAdjust="spacingAndGlyphs">
      {children}
    </text>
  );
}

function WhatsAppIcon({ x, y, size, color, inner }) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 24 24">
      <path d={WA} fill={color} />
      <path d={HANDSET} fill={inner} />
    </svg>
  );
}

export default function Hero({ demoHref = "#demo", chatbotHref = "#chatbot" }) {
  return (
    <section id="home" className="hero">
      <style>{CSS}</style>
      <div className="hero__stage">
        <img className="hero__bg" src={BG} alt="Jeeva AI WhatsApp chat for Softcrowd Technologies" />

        <svg className="hero__overlay" viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid slice">
          <rect x="82" y="165" width="304" height="52" rx="26" fill="none" stroke="#2fbf74" strokeWidth="1.6" />
          <circle cx="111" cy="191" r="10" fill="#35e07f" />
          <T x="137" y="198" w="224" size="20" weight="600">WhatsApp AI Automation</T>

          <g role="heading" aria-level="1" aria-label="Every enquiry deserves an instant answer.">
            <T x="80" y="320" w="813" size="76" weight="700">Every enquiry deserves</T>
            <T x="80" y="403" w="782" size="83" weight="700" fill="#35e07f">an instant answer.</T>
          </g>
          <path d="M86 439 Q145 423 216 422" fill="none" stroke="#35e07f" strokeWidth="7" strokeLinecap="round" />

          <g opacity="0.93">
            <text x="81" y="499" fontSize="23" fill="#fff" textLength="633" lengthAdjust="spacingAndGlyphs">
              Meet <tspan fontWeight="700">Jeeva AI</tspan> — your intelligent WhatsApp assistant that
            </text>
            <T x="81" y="533" w="694" size="23">answers questions, captures enquiries and keeps conversations</T>
            <T x="81" y="567" w="429" size="23">moving, even when your team is away.</T>
          </g>

          <a href={demoHref} className="hero__btn">
            <rect x="81" y="614" width="298" height="74" rx="37" fill="#35e07f" />
            <T x="121" y="659" w="184" size="22" weight="600" fill="#04271c">Book a free demo</T>
            <path d="M326 660 L342 644 M329 644 H342 V657" fill="none" stroke="#04271c" strokeWidth="3" />
          </a>

          <a href={chatbotHref} className="hero__btn">
            <rect x="406" y="615" width="261" height="73" rx="36.5" fill="transparent" stroke="#4fb98a" strokeWidth="1.8" />
            <WhatsAppIcon x={432} y={634} size={36} color="#fff" inner="#1fae5b" />
            <T x="484" y="659" w="146" size="21" weight="600">Explore chatbot</T>
          </a>

          {/* globe */}
          <g fill="none" stroke="#35e07f" strokeWidth="2.6">
            <circle cx="98" cy="750" r="14" />
            <ellipse cx="98" cy="750" rx="6.5" ry="14" />
            <path d="M84 750 H112" />
          </g>
          <T x="130" y="758" w="108" size="20">3 Languages</T>

          <path d="M312 734 L296 753 H306 L303 767 L320 746 H309 Z" fill="#35e07f" />
          <T x="337" y="758" w="155" size="20">Smart Automation</T>

          <path d="M566 734 L580 739 V750 Q579 761 566 767 Q553 761 552 750 V739 Z" fill="#35e07f" />
          <path d="M559 750 L564 755 L573 745" fill="none" stroke="#063526" strokeWidth="3" />
          <T x="598" y="758" w="150" size="20">Human Handover</T>

          <path d="M266 734 V768 M521 734 V768" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.5" />

          <text x="81" y="814" fontSize="17" fill="#d5e6de" textLength="456" lengthAdjust="spacingAndGlyphs">
            Used by <tspan fontWeight="600" fill="#fff">Softcrowd Technologies</tspan> · Built by{" "}
            <tspan fontWeight="600" fill="#fff">Softcrowd Technologies</tspan>
          </text>
          <path d="M552 809 H632" stroke="#ffffff" strokeOpacity="0.3" />
        </svg>
      </div>

      <img className="hero__phone" src={PHONE} alt="" />
    </section>
  );
}