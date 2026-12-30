
// import {
//   Clock3,
//   Languages,
//   LayoutDashboard,
//   MessageCircle,
//   ArrowUpRight,
// } from "lucide-react";

// const stats = [
//   {
//     id: 1,
//     icon: Clock3,
//     label: "Always Available",
//     title: "24/7",
//     description:
//       "Keep your business conversations active with automated customer support, even outside working hours.",
//     tag: "Round-the-clock support",
//     featured: true,
//   },
//   {
//     id: 2,
//     icon: Languages,
//     label: "Multi-language",
//     title: "Languages",
//     description:
//       "Communicate naturally with customers in English, Hindi, Marathi and Hinglish.",
//     tag: "Speak their language",
//   },
//   {
//     id: 3,
//     icon: LayoutDashboard,
//     label: "Simple Management",
//     title: "One Panel",
//     description:
//       "Manage customer conversations, captured leads and business inquiries from one easy dashboard.",
//     tag: "Everything in one place",
//   },
//   {
//     id: 4,
//     icon: MessageCircle,
//     label: "Smart Automation",
//     title: "AI Powered",
//     description:
//       "Automatically respond to common questions and help customers get the information they need.",
//     tag: "Less manual effort",
//   },
// ];

// export default function Stats() {
//   return (
//     <section
//       id="stats"
//       className="relative overflow-hidden bg-white py-20 sm:py-24"
//     >
//       {/* Background decoration */}
//       <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#25D366]/10 blur-[100px]" />
//       <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#128C7E]/10 blur-[100px]" />

//       <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

//         {/* Section Heading */}
//         <div className="mx-auto mb-14 max-w-3xl text-center">

//           <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#25D366]/30 bg-[#F0F8F4] px-4 py-2">
//             <span className="h-2 w-2 rounded-full bg-[#25D366]" />

//             <span className="text-xs font-bold uppercase tracking-wider text-[#075E54]">
//               Business Made Smarter
//             </span>
//           </div>

//           <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#172B25] sm:text-5xl">
//             More Conversations.
//             <span className="block text-[#075E54]">
//               More Possibilities.
//             </span>
//           </h2>

//           <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
//             Give your business the power to respond faster, manage inquiries
//             smarter and build better customer relationships with WhatsApp AI
//             automation.
//           </p>
//         </div>

//         {/* Feature Cards */}
//         <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

//           {stats.map((item) => {
//             const Icon = item.icon;

//             return (
//               <div
//                 key={item.id}
//                 className={`group relative overflow-hidden rounded-[26px] border p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(7,94,84,0.10)] ${
//                   item.featured
//                     ? "border-[#075E54] bg-[#075E54] text-white"
//                     : "border-gray-100 bg-[#F8FBF9] text-[#172B25] hover:border-[#25D366]/50"
//                 }`}
//               >
//                 {/* Decorative Circle */}
//                 <div
//                   className={`absolute -right-12 -top-12 h-36 w-36 rounded-full transition-transform duration-500 group-hover:scale-125 ${
//                     item.featured
//                       ? "bg-white/5"
//                       : "bg-[#25D366]/10"
//                   }`}
//                 />

//                 {/* Icon */}
//                 <div
//                   className={`relative mb-9 flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 group-hover:rotate-[-6deg] ${
//                     item.featured
//                       ? "bg-white/15 text-[#25D366]"
//                       : "bg-[#25D366]/15 text-[#075E54]"
//                   }`}
//                 >
//                   <Icon size={27} strokeWidth={1.8} />
//                 </div>

//                 {/* Label */}
//                 <p
//                   className={`relative text-xs font-bold uppercase tracking-wider ${
//                     item.featured
//                       ? "text-white/65"
//                       : "text-[#128C7E]"
//                   }`}
//                 >
//                   {item.label}
//                 </p>

//                 {/* Main Value */}
//                 <h3
//                   className={`relative mt-3 text-3xl font-bold tracking-tight ${
//                     item.featured
//                       ? "text-white"
//                       : "text-[#075E54]"
//                   }`}
//                 >
//                   {item.title}
//                 </h3>

//                 {/* Description */}
//                 <p
//                   className={`relative mt-4 min-h-[100px] text-sm leading-7 sm:text-base ${
//                     item.featured
//                       ? "text-white/75"
//                       : "text-gray-500"
//                   }`}
//                 >
//                   {item.description}
//                 </p>

//                 {/* Bottom Tag */}
//                 <div
//                   className={`relative mt-6 flex items-center justify-between border-t pt-5 ${
//                     item.featured
//                       ? "border-white/15"
//                       : "border-[#075E54]/10"
//                   }`}
//                 >
//                   <span
//                     className={`text-xs font-bold ${
//                       item.featured
//                         ? "text-[#b8f5d0]"
//                         : "text-[#075E54]"
//                     }`}
//                   >
//                     {item.tag}
//                   </span>

//                   <ArrowUpRight
//                     size={18}
//                     className={`transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${
//                       item.featured
//                         ? "text-[#25D366]"
//                         : "text-[#128C7E]"
//                     }`}
//                   />
//                 </div>
//               </div>
//             );
//           })}

//         </div>
//       </div>
//     </section>
//   );
// }


import { useEffect, useRef, useState } from "react";
import {
  Clock3,
  Languages,
  LayoutDashboard,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  {
    id: 1,
    icon: Clock3,
    label: "Always Available",
    title: "24/7",
    description:
      "Keep your business conversations active with automated customer support, even outside working hours.",
    tag: "Round-the-clock support",
    featured: true,
  },
  {
    id: 2,
    icon: Languages,
    label: "Multi-language",
    title: "Languages",
    description:
      "Communicate naturally with customers in English, Hindi, Marathi and Hinglish.",
    tag: "Speak their language",
  },
  {
    id: 3,
    icon: LayoutDashboard,
    label: "Simple Management",
    title: "One Panel",
    description:
      "Manage customer conversations, captured leads and business inquiries from one easy dashboard.",
    tag: "Everything in one place",
  },
  {
    id: 4,
    icon: MessageCircle,
    label: "Smart Automation",
    title: "AI Powered",
    description:
      "Automatically respond to common questions and help customers get the information they need.",
    tag: "Less manual effort",
  },
];

export default function Stats() {
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setMounted(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Tilt effect handler
  const handleTilt = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
    card.style.setProperty("--mouse-x", `${(x / rect.width) * 100}%`);
    card.style.setProperty("--mouse-y", `${(y / rect.height) * 100}%`);
  };

  const handleTiltReset = (e) => {
    const card = e.currentTarget;
    card.style.transform = "";
  };

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-[#F0F8F4] via-white to-[#E8F5EE] py-20 sm:py-28"
    >
      {/* Animated gradient mesh background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-96 w-96 animate-[float_14s_ease-in-out_infinite] rounded-full bg-[#25D366]/20 blur-[110px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 animate-[float_18s_ease-in-out_infinite_reverse] rounded-full bg-[#128C7E]/20 blur-[110px]" />
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 animate-[float_22s_ease-in-out_infinite] rounded-full bg-[#075E54]/10 blur-[120px]" />
        {/* Small floating particles */}
        <div className="absolute left-[15%] top-[30%] h-2 w-2 animate-[pulse-slow_4s_ease-in-out_infinite] rounded-full bg-[#25D366]/40" />
        <div className="absolute right-[20%] top-[20%] h-1.5 w-1.5 animate-[pulse-slow_5s_ease-in-out_infinite_1s] rounded-full bg-[#128C7E]/40" />
        <div className="absolute left-[25%] bottom-[25%] h-2.5 w-2.5 animate-[pulse-slow_6s_ease-in-out_infinite_2s] rounded-full bg-[#075E54]/30" />
        <div className="absolute right-[30%] bottom-[35%] h-1.5 w-1.5 animate-[pulse-slow_4.5s_ease-in-out_infinite_0.5s] rounded-full bg-[#25D366]/30" />
      </div>

      {/* Subtle grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(7,94,84,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(7,94,84,0.05) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div
          className={`mx-auto mb-16 max-w-3xl text-center transition-all duration-1000 ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#25D366]/30 bg-white/60 px-4 py-2 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#25D366]" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#075E54]">
              Business Made Smarter
            </span>
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#172B25] sm:text-5xl">
            More Conversations.
            <span className="relative block text-[#075E54]">
              More Possibilities.
              <svg
                className="absolute -bottom-2 left-1/2 h-3 w-64 -translate-x-1/2 text-[#25D366]/60"
                viewBox="0 0 200 12"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9C40 3 80 3 100 6C120 9 160 9 198 4"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
            Give your business the power to respond faster, manage inquiries
            smarter and build better customer relationships with WhatsApp AI
            automation.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                style={{
                  transitionDelay: `${index * 130}ms`,
                  animationDelay: `${index * 0.15}s`,
                }}
                onMouseMove={handleTilt}
                onMouseLeave={handleTiltReset}
                className={`group relative overflow-hidden rounded-[26px] border p-7 backdrop-blur-xl transition-all duration-700 will-change-transform ${
                  mounted
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                } ${
                  item.featured
                    ? "border-white/20 bg-gradient-to-br from-[#075E54]/90 via-[#0a7a6c]/90 to-[#128C7E]/90 text-white shadow-[0_20px_60px_rgba(7,94,84,0.35)]"
                    : "border-white/40 bg-white/40 text-[#172B25] shadow-[0_8px_32px_rgba(7,94,84,0.08)] hover:border-white/70 hover:bg-white/55 hover:shadow-[0_24px_60px_rgba(7,94,84,0.18)]"
                }`}
              >
                {/* Glass reflection sheen */}
                <div className="pointer-events-none absolute inset-0 rounded-[26px] bg-gradient-to-br from-white/40 via-white/0 to-white/0 opacity-60" />

                {/* Animated shimmer sweep */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[26px]">
                  <div
                    className={`absolute -inset-full w-[200%] rotate-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 ${
                      item.featured ? "via-white/15" : "via-white/50"
                    } group-hover:translate-x-full`}
                    style={{ animation: "shimmer 3.5s ease-in-out infinite" }}
                  />
                </div>

                {/* Animated conic gradient border on hover */}
                <div className="pointer-events-none absolute inset-0 rounded-[26px] opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div
                    className="absolute inset-0 rounded-[26px]"
                    style={{
                      padding: "1.5px",
                      background:
                        "conic-gradient(from var(--angle, 0deg), transparent 0%, #25D366 25%, transparent 50%, #128C7E 75%, transparent 100%)",
                      WebkitMask:
                        "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      WebkitMaskComposite: "xor",
                      maskComposite: "exclude",
                      animation: "spin-angle 4s linear infinite",
                    }}
                  />
                </div>

                {/* Mouse-following spotlight */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-[26px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(500px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(37,211,102,0.18), transparent 40%)",
                  }}
                />

                {/* Decorative floating circle */}
                <div
                  className={`absolute -right-12 -top-12 h-36 w-36 rounded-full transition-transform duration-700 group-hover:scale-150 ${
                    item.featured ? "bg-white/10" : "bg-[#25D366]/15"
                  }`}
                />

                {/* Featured badge */}
                {item.featured && (
                  <div className="absolute right-5 top-5 flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 backdrop-blur-md">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#25D366]" />
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#b8f5d0]">
                      Featured
                    </span>
                  </div>
                )}

                {/* Icon with floating animation */}
                <div
                  className={`relative mb-9 flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110 ${
                    item.featured
                      ? "bg-white/15 text-[#25D366] shadow-[0_0_30px_rgba(37,211,102,0.4)] backdrop-blur-md"
                      : "bg-gradient-to-br from-[#25D366]/25 to-[#128C7E]/15 text-[#075E54] shadow-[0_8px_20px_rgba(37,211,102,0.2)] backdrop-blur-md"
                  }`}
                  style={{ animation: `icon-float 3s ease-in-out infinite ${index * 0.4}s` }}
                >
                  <Icon size={27} strokeWidth={1.8} />
                  {item.featured && (
                    <span className="absolute -inset-1 -z-10 rounded-2xl bg-[#25D366]/40 blur-md animate-pulse" />
                  )}
                </div>

                {/* Label */}
                <p
                  className={`relative text-xs font-bold uppercase tracking-wider ${
                    item.featured ? "text-white/70" : "text-[#128C7E]"
                  }`}
                >
                  {item.label}
                </p>

                {/* Main Value */}
                <h3
                  className={`relative mt-3 text-3xl font-bold tracking-tight ${
                    item.featured ? "text-white" : "text-[#075E54]"
                  }`}
                >
                  {item.title}
                </h3>

                {/* Description */}
                <p
                  className={`relative mt-4 min-h-[100px] text-sm leading-7 sm:text-base ${
                    item.featured ? "text-white/80" : "text-gray-600"
                  }`}
                >
                  {item.description}
                </p>

                {/* Bottom Tag */}
                <div
                  className={`relative mt-6 flex items-center justify-between border-t pt-5 ${
                    item.featured ? "border-white/20" : "border-[#075E54]/10"
                  }`}
                >
                  <span
                    className={`text-xs font-bold ${
                      item.featured ? "text-[#b8f5d0]" : "text-[#075E54]"
                    }`}
                  >
                    {item.tag}
                  </span>

                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-500 group-hover:rotate-45 group-hover:scale-110 ${
                      item.featured
                        ? "bg-[#25D366]/20 text-[#25D366]"
                        : "bg-[#25D366]/15 text-[#128C7E]"
                    }`}
                  >
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(20px, -20px) scale(1.08); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.4); }
        }
        @keyframes icon-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%) rotate(12deg); }
          50%, 100% { transform: translateX(100%) rotate(12deg); }
        }
        @property --angle {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes spin-angle {
          to { --angle: 360deg; }
        }
      `}</style>
    </section>
  );
}