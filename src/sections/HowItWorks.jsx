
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
import {
  Smartphone,
  Settings2,
  MessageCircle,
  ArrowRight,
  Check,
  ArrowUpRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Connect WhatsApp",
    subtitle: "Start with your business number.",
    description:
      "We connect your business number to the Meta WhatsApp Business API and prepare it for automated conversations.",
    icon: Smartphone,
    details: [
      "Business number connection",
      "Meta API configuration",
      "WhatsApp setup",
    ],
    previewTitle: "WhatsApp Connected",
    previewText: "Your business number is ready to receive messages.",
    previewStatus: "Connection successful",
  },
  {
    number: "02",
    title: "Set up your organisation",
    subtitle: "Make Jeeva AI yours.",
    description:
      "Add your organisation's information, contact details, services and frequently asked questions through the admin panel.",
    icon: Settings2,
    details: [
      "Organisation details",
      "Services and FAQs",
      "Admin panel configuration",
    ],
    previewTitle: "Organisation Profile",
    previewText: "Your business information is ready for Jeeva AI.",
    previewStatus: "Profile configured",
  },
  {
    number: "03",
    title: "Start receiving enquiries",
    subtitle: "Let conversations begin.",
    description:
      "Jeeva AI starts responding to incoming enquiries while your team can monitor requests and take over whenever needed.",
    icon: MessageCircle,
    details: [
      "Automated AI replies",
      "Enquiry dashboard",
      "Live staff takeover",
    ],
    previewTitle: "You're Live!",
    previewText:
      "A new customer enquiry has arrived. Jeeva AI is ready to respond.",
    previewStatus: "Automation active",
  },
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  const current = steps[activeStep];
  const ActiveIcon = current.icon;

  return (
    <section
      id="how-it-works"
      className="overflow-hidden bg-[#06362F] px-5 py-20 text-white sm:px-8 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Centered Heading */}
        <div className="mb-16 flex flex-col items-center text-center">

          <div className="mb-5 flex items-center justify-center gap-2 text-[#25D366]">
            <span className="h-[2px] w-8 bg-[#25D366]" />

            <span className="text-xs font-bold uppercase tracking-[0.16em]">
              Simple process
            </span>

            <span className="h-[2px] w-8 bg-[#25D366]" />
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            From setup to
            <span className="block text-[#25D366]">
              smart conversations.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
            Getting started with Jeeva AI is simple. Three straightforward
            steps are all it takes to get your WhatsApp automation running.
          </p>
        </div>

        {/* Main Journey */}
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          {/* Timeline */}
          <div>
            <div className="mb-8 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-white/40">
                Your setup journey
              </span>

              <span className="text-xs font-bold text-[#25D366]">
                STEP 0{activeStep + 1} / 03
              </span>
            </div>

            <div className="relative">

              {/* Timeline line */}
              <div className="absolute bottom-12 left-[19px] top-7 w-px bg-white/15" />

              <div
                className="absolute left-[19px] top-7 w-px bg-[#25D366] transition-all duration-500"
                style={{
                  height: `${activeStep * 50}%`,
                  maxHeight: "calc(100% - 48px)",
                }}
              />

              <div className="space-y-3">
                {steps.map((item, index) => {
                  const Icon = item.icon;
                  const isActive = activeStep === index;
                  const isCompleted = index < activeStep;

                  return (
                    <button
                      key={item.number}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveStep(index)}
                      onMouseEnter={() => setActiveStep(index)}
                      className={`group relative flex w-full items-start gap-5 rounded-2xl p-4 text-left transition-all duration-300 sm:p-5 ${
                        isActive
                          ? "bg-white/[0.09]"
                          : "hover:bg-white/[0.04]"
                      }`}
                    >
                      <div
                        className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isActive
                            ? "border-[#25D366] bg-[#25D366] text-[#06362F]"
                            : isCompleted
                              ? "border-[#25D366] bg-[#25D366]/15 text-[#25D366]"
                              : "border-white/20 bg-[#06362F] text-white/50"
                        }`}
                      >
                        {isCompleted ? (
                          <Check size={17} />
                        ) : (
                          <Icon size={17} />
                        )}
                      </div>

                      <div className="min-w-0 flex-1 pb-1">
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`text-sm font-bold transition-colors sm:text-base ${
                              isActive ? "text-white" : "text-white/65"
                            }`}
                          >
                            {item.title}
                          </span>

                          <ArrowUpRight
                            size={17}
                            className={`shrink-0 transition-all duration-300 ${
                              isActive
                                ? "text-[#25D366] opacity-100"
                                : "text-white/30 opacity-0 group-hover:opacity-100"
                            }`}
                          />
                        </div>

                        <p className="mt-2 text-xs leading-6 text-white/40 sm:text-sm">
                          {item.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Dynamic Preview Panel */}
          <div
            key={current.number}
            className="jv-step-enter relative flex min-h-[430px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0B453B] p-7 sm:p-10 lg:p-12"
          >
            {/* Decorative elements */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/[0.06]" />

            <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/[0.06]" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#25D366]">
                  Step {current.number}
                </span>

                <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-white/50">
                  Setup process
                </span>
              </div>

              <h3 className="mt-9 max-w-lg text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                {current.title}
              </h3>

              <p className="mt-4 max-w-lg text-sm leading-7 text-white/55 sm:text-base">
                {current.description}
              </p>

              <div className="mt-8 space-y-3">
                {current.details.map((detail) => (
                  <div
                    key={detail}
                    className="flex items-center gap-3 text-sm font-medium text-white/75"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366]">
                      <Check size={12} />
                    </span>

                    {detail}
                  </div>
                ))}
              </div>
            </div>

            {/* Preview Card */}
            <div className="relative mt-12 rounded-2xl border border-white/10 bg-[#06362F]/70 p-5 sm:p-6">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366]">
                  <ActiveIcon size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-white">
                    {current.previewTitle}
                  </p>

                  <p className="mt-1 text-xs text-white/40">
                    Jeeva AI setup
                  </p>
                </div>

                <span className="flex items-center gap-1.5 text-xs font-bold text-[#25D366]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" />
                  Active
                </span>
              </div>

              <p className="py-5 text-sm leading-7 text-white/65">
                {current.previewText}
              </p>

              <div className="flex items-center gap-2 border-t border-white/10 pt-4 text-xs font-bold text-[#25D366]">
                <Check size={14} />
                {current.previewStatus}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Progress */}
        <div className="mt-12 flex items-center gap-4 border-t border-white/10 pt-6">
          <div className="flex flex-1 gap-2">
            {steps.map((item, index) => (
              <button
                key={item.number}
                type="button"
                aria-label={`Go to step ${index + 1}`}
                aria-pressed={activeStep === index}
                onClick={() => setActiveStep(index)}
                className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                  index <= activeStep ? "bg-[#25D366]" : "bg-white/15"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              setActiveStep((activeStep + 1) % steps.length)
            }
            className="inline-flex shrink-0 items-center gap-2 text-xs font-bold text-white/65 transition hover:text-[#25D366]"
          >
            Next step
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes jvStepEnter {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .jv-step-enter {
          animation: jvStepEnter 0.4s ease both;
        }

        @media (prefers-reduced-motion: reduce) {
          .jv-step-enter {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}