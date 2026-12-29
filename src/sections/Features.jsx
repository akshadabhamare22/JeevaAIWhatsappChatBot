
// import {
//   MessageCircle,
//   Users,
//   CalendarCheck,
//   ShoppingBag,
//   Languages,
//   BarChart3,
//   LayoutDashboard,
//   ArrowUpRight,
// } from "lucide-react";

// const features = [
//   {
//     number: "01",
//     icon: MessageCircle,
//     title: "Smart Auto Replies",
//     description:
//       "Respond to customer messages instantly with intelligent AI-powered replies, even when your team is offline.",
//     tag: "24/7 Support",
//   },
//   {
//     number: "02",
//     icon: Languages,
//     title: "Multi-Language Support",
//     description:
//       "Communicate naturally with customers in English, Hindi, Marathi and Hinglish.",
//     tag: " Languages",
//   },
//   {
//     number: "03",
//     icon: Users,
//     title: "Lead Capture",
//     description:
//       "Automatically collect customer details and inquiries so you never miss a potential business opportunity.",
//     tag: "Lead Management",
//   },
//   {
//     number: "04",
//     icon: CalendarCheck,
//     title: "Appointment Booking",
//     description:
//       "Make appointment scheduling easier by allowing customers to share their requirements directly on WhatsApp.",
//     tag: "Easy Scheduling",
//   },
//   {
//     number: "05",
//     icon: ShoppingBag,
//     title: "Catalog & FAQ",
//     description:
//       "Showcase your products or services, share menu details and answer frequently asked questions automatically.",
//     tag: "Product Showcase",
//   },
//   {
//     number: "06",
//     icon: BarChart3,
//     title: "Detailed Reports",
//     description:
//       "Track conversations, customer inquiries and lead activity through organized reports.",
//     tag: "Business Insights",
//   },
//   {
//     number: "07",
//     icon: LayoutDashboard,
//     title: "Easy Admin Panel",
//     description:
//       "Manage chatbot settings, conversations, leads and business information from one simple dashboard.",
//     tag: "Complete Control",
//   },
// ];

// function Features() {
//   return (
//     <section
//       id="features"
//       className="relative overflow-hidden bg-white px-5 py-24 sm:px-8 lg:px-16"
//     >
//       {/* Background decoration */}
//       <div className="pointer-events-none absolute -left-40 top-32 h-80 w-80 rounded-full bg-[#25D366]/[0.06] blur-[100px]" />
//       <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-[#128C7E]/[0.07] blur-[100px]" />

//       <div className="relative mx-auto max-w-7xl">
//         {/* Section heading */}
//         <div className="mx-auto mb-16 max-w-3xl text-center">
//           <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#25D366]/30 bg-[#25D366]/[0.08] px-4 py-2">
//             <MessageCircle size={15} className="text-[#075E54]" />
//             <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#075E54]">
//               Powerful Features
//             </span>
//           </div>

//           <h2 className="text-4xl font-black leading-tight tracking-tight text-[#172B25] sm:text-5xl lg:text-6xl">
//             Everything Your Business
//             <span className="mt-2 block text-[#075E54]">
//               Needs on WhatsApp.
//             </span>
//           </h2>

//           <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-500 sm:text-lg">
//             Simplify customer communication, automate everyday tasks and
//             manage your business conversations with one intelligent WhatsApp
//             solution.
//           </p>
//         </div>

//         {/* Feature cards */}
//         <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//           {features.map((feature, index) => {
//             const Icon = feature.icon;

//             return (
//               <div
//                 key={feature.number}
//                 className={`group relative flex min-h-[290px] flex-col overflow-hidden rounded-3xl border border-[#E4EEE8] bg-[#F8FBF9] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#25D366]/50 hover:bg-white hover:shadow-[0_20px_55px_rgba(7,94,84,0.10)] ${
//                   index === 0 ? "lg:col-span-1" : ""
//                 }`}
//               >
//                 {/* Card top */}
//                 <div className="mb-9 flex items-center justify-between">
//                   <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#075E54] text-white shadow-lg shadow-[#075E54]/15 transition-all duration-300 group-hover:rotate-[-6deg] group-hover:bg-[#25D366] group-hover:text-[#075E54]">
//                     <Icon size={25} strokeWidth={1.8} />
//                   </div>

//                   <span className="text-sm font-bold tracking-widest text-[#A8BDB2]">
//                     {feature.number}
//                   </span>
//                 </div>

//                 {/* Card content */}
//                 <div className="flex-1">
//                   <h3 className="mb-3 text-xl font-bold text-[#172B25] transition-colors group-hover:text-[#075E54]">
//                     {feature.title}
//                   </h3>

//                   <p className="text-sm leading-7 text-gray-500">
//                     {feature.description}
//                   </p>
//                 </div>

//                 {/* Card footer */}
//                 <div className="mt-7 flex items-center justify-between border-t border-[#E5EEE8] pt-5">
//                   <span className="rounded-full bg-[#E8F6ED] px-3 py-1.5 text-xs font-semibold text-[#075E54]">
//                     {feature.tag}
//                   </span>

//                   <ArrowUpRight
//                     size={19}
//                     className="text-[#9BB4A7] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#075E54]"
//                   />
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* Bottom CTA */}
//         <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-3xl bg-[#075E54] p-8 text-center sm:flex-row sm:px-10 sm:text-left">
//           <div>
//             <h3 className="text-2xl font-bold text-white sm:text-3xl">
//               Ready to simplify your WhatsApp communication?
//             </h3>
//             <p className="mt-2 text-sm leading-6 text-white/75">
//               Let automation handle the conversations while you focus on
//               growing your business.
//             </p>
//           </div>

//           <a
//             href="#contact"
//             className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#25D366] px-7 py-4 text-sm font-bold text-[#063D32] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
//           >
//             Get Started
//             <ArrowUpRight size={18} />
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Features;
import { useState } from "react";
import {
  Bot,
  Languages,
  ClipboardList,
  Headset,
  Send,
  ArrowUpRight,
  Check,
} from "lucide-react";

const items = [
  {
    icon: Bot,
    number: "01",
    title: "AI-powered replies",
    description:
      "Answer common questions about your courses and services instantly, even when your team is unavailable.",
    points: ["Instant responses", "Automated FAQs", "24/7 availability"],
    preview: "Hello! 👋 How can we help you today?",
    response: "I'd like to know more about your courses.",
  },
  {
    icon: Languages,
    number: "02",
    title: "Multilingual conversations",
    description:
      "Make every conversation comfortable with support for English, Hindi and Marathi.",
    points: ["English", "Hindi", "Marathi"],
    preview: "नमस्कार! आम्ही तुम्हाला कशी मदत करू शकतो?",
    response: "मला कोर्सबद्दल माहिती हवी आहे.",
  },
  {
    icon: ClipboardList,
    number: "03",
    title: "Enquiry management",
    description:
      "Keep every enquiry organised and follow its progress from the first message to completion.",
    points: ["Track new enquiries", "Monitor follow-ups", "Manage status"],
    preview: "New enquiry received",
    response: "Status updated: Contacted",
  },
  {
    icon: Headset,
    number: "04",
    title: "Human handover",
    description:
      "Let your staff take over a conversation whenever someone needs personal attention.",
    points: ["Live staff takeover", "Personal assistance", "Smooth handover"],
    preview: "Connecting you with our team...",
    response: "A team member has joined the chat.",
  },
  {
    icon: Send,
    number: "05",
    title: "Templates & campaigns",
    description:
      "Reach opted-in customers with WhatsApp-approved templates and campaign messages.",
    points: ["Approved templates", "Customer updates", "Campaign messaging"],
    preview: "Your admission enquiry is received!",
    response: "Thank you. We will contact you shortly.",
  },
];

export default function Features() {
  const [active, setActive] = useState(0);
  const selected = items[active];
  const ActiveIcon = selected.icon;

  return (
    <section
      id="features"
      className="overflow-hidden bg-white px-5 py-20 text-[#172B25] sm:px-8 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-14 flex flex-col items-center text-center">
          <div className="mb-5 flex items-center justify-center gap-2 text-[#128C7E]">
            <span className="h-[2px] w-8 bg-[#25D366]" />
            <span className="text-xs font-bold uppercase tracking-[0.16em]">
              What we offer
            </span>
            <span className="h-[2px] w-8 bg-[#25D366]" />
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#172B25] sm:text-5xl">
            One platform.
            <span className="block text-[#07875C]">
              Smarter conversations.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
            Everything your team needs to manage WhatsApp conversations,
            support enquiries and build better customer relationships.
          </p>
        </div>

        {/* Interactive Feature Explorer */}
        <div className="grid overflow-hidden rounded-2xl border border-[#E6EEE8] lg:grid-cols-[0.9fr_1.1fr]">

          {/* Feature List */}
          <div className="bg-white p-5 sm:p-8 lg:p-10">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                Explore features
              </span>

              <span className="text-xs font-bold text-[#128C7E]">
                0{active + 1} / 05
              </span>
            </div>

            <div className="space-y-1">
              {items.map((item, index) => {
                const ItemIcon = item.icon;
                const isActive = active === index;

                return (
                  <button
                    key={item.number}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActive(index)}
                    onMouseEnter={() => setActive(index)}
                    className={`group flex w-full items-center gap-4 rounded-xl border-b border-[#EDF2EE] px-3 py-5 text-left transition-all duration-300 ${
                      isActive
                        ? "bg-[#F0F9F3]"
                        : "hover:bg-[#F8FBF9]"
                    }`}
                  >
                    <span
                      className={`text-xs font-bold tabular-nums ${
                        isActive ? "text-[#128C7E]" : "text-gray-300"
                      }`}
                    >
                      {item.number}
                    </span>

                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                        isActive
                          ? "bg-[#075E54] text-white"
                          : "bg-[#F3F7F4] text-[#648078] group-hover:bg-[#E9F8EF]"
                      }`}
                    >
                      <ItemIcon size={19} />
                    </div>

                    <span
                      className={`flex-1 text-sm font-bold sm:text-base ${
                        isActive ? "text-[#075E54]" : "text-[#344B41]"
                      }`}
                    >
                      {item.title}
                    </span>

                    <ArrowUpRight
                      size={17}
                      className={`transition-all duration-300 ${
                        isActive
                          ? "translate-x-0 text-[#128C7E] opacity-100"
                          : "-translate-x-1 text-gray-300 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feature Preview */}
          <div className="relative flex min-h-[480px] flex-col justify-between overflow-hidden bg-[#F0F8F2] p-7 sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#128C7E]/10" />
            <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#128C7E]/10" />

            <div key={selected.number} className="jv-feature-enter relative">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-[#128C7E]/20 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#075E54]">
                  Feature {selected.number}
                </span>

                <ActiveIcon size={25} className="text-[#128C7E]" />
              </div>

              <h3 className="mt-10 max-w-md text-3xl font-bold leading-tight tracking-tight text-[#172B25] sm:text-4xl">
                {selected.title}
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-[#52665D] sm:text-base">
                {selected.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {selected.points.map((point) => (
                  <span
                    key={point}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D6E9DC] bg-white/70 px-3 py-2 text-xs font-semibold text-[#345B49]"
                  >
                    <Check size={13} className="text-[#128C7E]" />
                    {point}
                  </span>
                ))}
              </div>
            </div>

            {/* WhatsApp Conversation Preview */}
            <div
              key={`preview-${selected.number}`}
              className="jv-chat-enter relative mt-12 max-w-md self-end"
            >
              <div className="overflow-hidden rounded-2xl border border-[#DDEAE0] bg-white shadow-[0_12px_40px_rgba(7,94,84,0.06)]">
                <div className="flex items-center gap-3 border-b border-[#EDF2EE] px-4 py-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#075E54] text-white">
                    <Bot size={19} />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#172B25]">
                      Jeeva AI
                    </p>

                    <p className="text-xs font-medium text-[#128C7E]">
                      <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-[#25D366]" />
                      Online
                    </p>
                  </div>
                </div>

                <div className="space-y-3 bg-[#F7FAF7] p-4">
                  <div className="max-w-[90%] rounded-xl rounded-tl-none bg-white px-4 py-3 text-xs leading-5 text-[#344B41] shadow-sm">
                    {selected.preview}
                  </div>

                  <div className="ml-auto max-w-[90%] rounded-xl rounded-tr-none bg-[#DDF5E5] px-4 py-3 text-xs leading-5 text-[#24543C]">
                    {selected.response}
                  </div>

                  <p className="pt-1 text-right text-xs text-gray-400">
                    Example conversation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-7 flex flex-col gap-3 border-t border-[#E8EFEA] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-gray-400">
            Designed to make every customer conversation count.
          </p>

          <a
            href="#demo"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#075E54] transition-colors hover:text-[#128C7E]"
          >
            See how it works
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <style>{`
        @keyframes featureEnter {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .jv-feature-enter {
          animation: featureEnter 0.4s ease both;
        }

        .jv-chat-enter {
          animation: featureEnter 0.45s ease both;
        }

        @media (prefers-reduced-motion: reduce) {
          .jv-feature-enter,
          .jv-chat-enter {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
