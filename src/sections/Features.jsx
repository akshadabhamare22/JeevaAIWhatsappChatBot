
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
import { Bot, Languages, ClipboardList, Headset, Send } from "lucide-react";

const items = [
  [Bot, "AI replies", "Answers common questions about your courses and services as soon as they arrive."],
  [Languages, "Multilingual support", "Chats with people in English, Hindi and Marathi."],
  [ClipboardList, "Enquiry tracking", "See each request move from new to contacted, completed or closed."],
  [Headset, "Live staff takeover", "Your team can step into a conversation when a person needs help."],
  [Send, "Templates and campaigns", "Send WhatsApp-approved messages to people who have opted in."],
];

export default function Features() {
  const [active, setActive] = useState(0);
  const [Icon, title, text] = items[active];

  return (
    <section id="features" className="bg-white py-24 text-[#172B25]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="max-w-xl text-4xl font-extrabold tracking-tight sm:text-5xl">What Jeeva AI does for your team</h2>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-2">
            {items.map(([I, name], i) => (
              <button key={name} aria-pressed={i === active} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}
                className={`flex items-center gap-4 rounded-2xl px-5 py-4 text-left text-lg font-bold transition-all duration-300 ${i === active ? "translate-x-2 bg-[#06362f] text-white" : "hover:bg-[#eef8f2]"}`}>
                <I size={22} aria-hidden="true" /> {name}
              </button>
            ))}
          </div>
          <div key={title} className="jv-pop flex min-h-[320px] flex-col justify-end rounded-[2rem] bg-[#e4f7ec] p-10">
            <Icon size={72} className="mb-auto text-[#128C7E]" aria-hidden="true" />
            <h3 className="mt-8 text-3xl font-extrabold">{title}</h3>
            <p className="mt-3 text-lg leading-8 text-[#172B25]/70">{text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}