
// import {
//   MessageCircle,
//   Brain,
//   UserCheck,
//   CalendarCheck,
//   ArrowRight,
//   Smartphone,
// } from "lucide-react";

// const steps = [
//   {
//     number: "01",
//     icon: MessageCircle,
//     title: "Customer Sends a Message",
//     description:
//       "A customer messages your business on WhatsApp to ask about a product, service or enquiry.",
//     example: '"Hi! I want to know more about your services."',
//   },
//   {
//     number: "02",
//     icon: Brain,
//     title: "AI Understands & Replies",
//     description:
//       "Our AI chatbot understands the customer's query and responds instantly with relevant information.",
//     example: '"Hello! Sure, I can help you with that."',
//   },
//   {
//     number: "03",
//     icon: UserCheck,
//     title: "Capture Customer Leads",
//     description:
//       "The chatbot collects important customer details and requirements automatically.",
//     example: "Name • Contact • Requirements",
//   },
//   {
//     number: "04",
//     icon: CalendarCheck,
//     title: "Manage & Follow Up",
//     description:
//       "View inquiries, manage conversations and handle appointment requests from your admin panel.",
//     example: "Lead saved successfully!",
//   },
// ];

// function HowItWorks() {
//   return (
//     <section
//       id="how-it-works"
//       className="relative overflow-hidden bg-[#F5FAF7] px-5 py-24 sm:px-8 lg:px-16"
//     >
//       {/* Background effects */}
//       <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#25D366]/10 blur-[110px]" />
//       <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#128C7E]/10 blur-[110px]" />

//       <div className="relative mx-auto max-w-7xl">
//         {/* Heading */}
//         <div className="mx-auto mb-20 max-w-3xl text-center">
//           <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#25D366]/30 bg-white px-4 py-2">
//             <Smartphone size={15} className="text-[#075E54]" />
//             <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#075E54]">
//               Simple Process
//             </span>
//           </div>

//           <h2 className="text-4xl font-black leading-tight tracking-tight text-[#172B25] sm:text-5xl lg:text-6xl">
//             From First Message
//             <span className="mt-2 block text-[#075E54]">
//               to Real Opportunities.
//             </span>
//           </h2>

//           <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-500 sm:text-lg">
//             Getting started with WhatsApp automation is simple. Here's how
//             your AI chatbot turns everyday conversations into organized
//             business opportunities.
//           </p>
//         </div>

//         {/* Steps */}
//         <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
//           {/* Connecting line - desktop */}
//           <div className="absolute left-[12%] right-[12%] top-10 hidden h-[2px] bg-gradient-to-r from-[#25D366]/20 via-[#128C7E]/50 to-[#25D366]/20 lg:block" />

//           {steps.map((step, index) => {
//             const Icon = step.icon;

//             return (
//               <div key={step.number} className="relative">
//                 {/* Step icon */}
//                 <div className="relative z-10 mb-8 flex items-center justify-center">
//                   <div className="flex h-20 w-20 items-center justify-center rounded-3xl border-[6px] border-[#F5FAF7] bg-[#075E54] text-white shadow-xl shadow-[#075E54]/15 transition-all duration-300 hover:-translate-y-2 hover:bg-[#25D366] hover:text-[#075E54]">
//                     <Icon size={29} strokeWidth={1.8} />
//                   </div>

//                   <span className="absolute -right-1 top-0 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#F5FAF7] bg-[#25D366] text-xs font-black text-[#075E54]">
//                     {step.number}
//                   </span>
//                 </div>

//                 {/* Card */}
//                 <div className="h-full rounded-3xl border border-[#E1ECE5] bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#25D366]/50 hover:shadow-[0_20px_50px_rgba(7,94,84,0.09)]">
//                   <div className="mb-4 flex items-center justify-between">
//                     <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#128C7E]">
//                       Step {step.number}
//                     </span>

//                     {index !== steps.length - 1 && (
//                       <ArrowRight
//                         size={17}
//                         className="text-[#A5BDB0]"
//                       />
//                     )}
//                   </div>

//                   <h3 className="mb-3 text-xl font-bold leading-snug text-[#172B25]">
//                     {step.title}
//                   </h3>

//                   <p className="min-h-[105px] text-sm leading-7 text-gray-500">
//                     {step.description}
//                   </p>

//                   {/* Example box */}
//                   <div className="mt-6 rounded-2xl bg-[#F0F8F3] p-4">
//                     <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#128C7E]">
//                       {index === 0
//                         ? "Customer Message"
//                         : index === 1
//                         ? "AI Response"
//                         : index === 2
//                         ? "Lead Details"
//                         : "Admin Panel"}
//                     </p>

//                     <p className="text-sm font-semibold leading-6 text-[#075E54]">
//                       {step.example}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* Bottom message */}
//         <div className="mt-16 flex flex-col items-center justify-between gap-5 rounded-3xl bg-[#075E54] px-8 py-9 text-center sm:flex-row sm:text-left">
//           <div>
//             <h3 className="text-2xl font-bold text-white">
//               Your WhatsApp. Your AI Assistant.
//             </h3>
//             <p className="mt-2 text-sm leading-6 text-white/70">
//               Automate conversations and keep your business moving forward.
//             </p>
//           </div>

//           <a
//             href="#demo"
//             className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#25D366] px-7 py-4 text-sm font-bold text-[#063D32] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
//           >
//             Explore Demo
//             <ArrowRight size={18} />
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default HowItWorks;


import { useState } from "react";

const steps = [
  ["Connect your WhatsApp number", "We set up the Meta WhatsApp API for your business number."],
  ["Add your organisation’s details", "Enter your contact details, menu and common questions in the admin panel."],
  ["Start receiving enquiries", "Jeeva AI replies to people, and new requests appear on your dashboard."],
];

export default function HowItWorks() {
  const [step, setStep] = useState(0);

  return (
    <section id="how-it-works" className="bg-[#06362f] py-24 text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Go live in three steps</h2>
        <div className="mt-12 h-2 rounded-full bg-white/15">
          <div className="h-full rounded-full bg-[#25D366] transition-all duration-700" style={{ width: `${((step + 1) / 3) * 100}%` }} />
        </div>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map(([title, text], i) => (
            <li key={title}>
              <button aria-pressed={i === step} onClick={() => setStep(i)} onMouseEnter={() => setStep(i)}
                className={`h-full w-full rounded-3xl p-7 text-left transition-all duration-300 ${i === step ? "-translate-y-2 bg-white text-[#06362f]" : "bg-white/10"}`}>
                <span className="text-4xl font-extrabold text-[#25D366]">{i + 1}</span>
                <span className="mt-5 block text-xl font-bold">{title}</span>
                <span className="mt-3 block leading-7 opacity-75">{text}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}