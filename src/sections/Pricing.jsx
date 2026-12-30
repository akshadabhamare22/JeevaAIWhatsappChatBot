
// import {
//   Check,
//   MessageCircle,
//   ShieldCheck,
//   Settings,
//   ArrowUpRight,
//   Sparkles,
//   Headphones,
// } from "lucide-react";

// const setupFeatures = [
//   "Meta WhatsApp API Setup",
//   "Product Catalog / Menu Setup",
//   "AI-Powered FAQ Bot",
//   "Bulk Inquiry Capture",
//   "Admin Panel Access",
//   "Initial Chatbot Configuration",
// ];

// const maintenanceFeatures = [
//   "Cloud Hosting",
//   "Webhook Uptime Monitoring",
//   "WhatsApp Template Approvals",
//   "Minor Updates & Improvements",
//   "Technical Maintenance",
//   "Ongoing System Support",
// ];

// function Pricing() {
//   return (
//     <section
//       id="pricing"
//       className="relative overflow-hidden bg-[#FAFCFA] px-5 py-20 sm:px-8 lg:px-16"
//     >
//       <div className="mx-auto max-w-7xl">

//         {/* Heading */}
//         <div className="mx-auto mb-12 max-w-2xl text-center">
//           <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#DCEBE0] bg-white px-4 py-2">
//             <MessageCircle size={15} className="text-[#075E54]" />
//             <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#075E54]">
//               Pricing Plans
//             </span>
//           </div>

//           <h2 className="text-4xl font-bold tracking-tight text-[#172B25] sm:text-5xl">
//             Simple pricing.
//             <span className="block text-[#07875C]">
//               Powerful possibilities.
//             </span>
//           </h2>

//           <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
//             Everything you need to automate your WhatsApp communication,
//             manage enquiries and grow your business.
//           </p>
//         </div>

//         {/* Special Offer */}
//         <div className="mb-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#DCEBE0] bg-white p-6 sm:flex-row sm:items-center sm:px-8">
//           <div className="flex items-start gap-4">
//             <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E7F7EC] text-[#07875C]">
//               <Sparkles size={21} />
//             </div>

//             <div>
//               <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#07875C]">
//                 Special Launch Offer
//               </p>

//               <h3 className="text-xl font-bold text-[#172B25] sm:text-2xl">
//                 First 3 Months – No Maintenance Charges!
//               </h3>

//               <p className="mt-1 text-sm text-gray-500">
//                 Start your WhatsApp AI journey with three months of
//                 maintenance-free service.
//               </p>
//             </div>
//           </div>

//           <div className="shrink-0 rounded-xl bg-[#075E54] px-5 py-3 text-center text-white">
//             <p className="text-2xl font-bold">03 Months</p>
//             <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-widest text-white/70">
//               Maintenance Free
//             </p>
//           </div>
//         </div>

//         {/* Pricing Cards */}
//         <div className="grid items-stretch gap-6 lg:grid-cols-2">

//           {/* Setup Card */}
//           <div className="group flex flex-col rounded-2xl border border-[#E1EAE3] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#9BCDB0] hover:shadow-[0_18px_45px_rgba(7,94,84,0.07)] sm:p-9">

//             <div className="mb-6 flex items-center justify-between">
//               <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F6EC] text-[#075E54] transition-transform duration-300 group-hover:scale-110">
//                 <Settings size={23} />
//               </div>

//               <span className="rounded-full border border-[#DCEBE0] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#075E54]">
//                 One-Time Payment
//               </span>
//             </div>

//             <h3 className="text-xl font-bold text-[#172B25]">
//               Chatbot Setup
//             </h3>

//             <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
//               Everything you need to get your WhatsApp AI chatbot ready
//               for your business.
//             </p>

//             <div className="my-7 border-b border-[#E9EFEB] pb-7">
//               <div className="flex items-baseline gap-1">
//                 <span className="text-4xl font-bold tracking-tight text-[#075E54] sm:text-5xl">
//                   ₹15,000
//                 </span>
//               </div>

//               <p className="mt-2 text-xs text-gray-400">
//                 One-time setup fee
//               </p>
//             </div>

//             <p className="mb-5 text-xs font-bold uppercase tracking-widest text-[#075E54]">
//               What's Included
//             </p>

//             <div className="flex-1 space-y-4">
//               {setupFeatures.map((feature) => (
//                 <div key={feature} className="flex items-center gap-3">
//                   <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E7F7EC]">
//                     <Check size={12} className="text-[#07875C]" />
//                   </div>

//                   <span className="text-sm text-[#405149]">
//                     {feature}
//                   </span>
//                 </div>
//               ))}
//             </div>

//             <a
//               href="#contact"
//               className="mt-9 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#075E54] px-5 py-3.5 text-sm font-bold text-[#075E54] transition-all duration-300 hover:bg-[#075E54] hover:text-white"
//             >
//               Get Started
//               <ArrowUpRight size={17} />
//             </a>
//           </div>

//           {/* Maintenance Card */}
//           <div className="group relative flex flex-col rounded-2xl border border-[#075E54] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(7,94,84,0.10)] sm:p-9">

//             <div className="absolute right-0 top-0 rounded-bl-xl rounded-tr-2xl bg-[#075E54] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-white">
//               Ongoing Support
//             </div>

//             <div className="mb-6 flex items-center justify-between">
//               <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F6EC] text-[#075E54] transition-transform duration-300 group-hover:scale-110">
//                 <ShieldCheck size={24} />
//               </div>
//             </div>

//             <h3 className="text-xl font-bold text-[#172B25]">
//               Maintenance & Support
//             </h3>

//             <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
//               Keep your chatbot running smoothly with ongoing technical
//               maintenance and support.
//             </p>

//             <div className="my-7 border-b border-[#E9EFEB] pb-7">
//               <div className="flex items-baseline gap-1">
//                 <span className="text-4xl font-bold tracking-tight text-[#075E54] sm:text-5xl">
//                   ₹9,000
//                 </span>
//               </div>

//               <p className="mt-2 text-xs text-gray-400">
//                 3-month maintenance package
//               </p>
//             </div>

//             <p className="mb-5 text-xs font-bold uppercase tracking-widest text-[#075E54]">
//               What's Included
//             </p>

//             <div className="flex-1 space-y-4">
//               {maintenanceFeatures.map((feature) => (
//                 <div key={feature} className="flex items-center gap-3">
//                   <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E7F7EC]">
//                     <Check size={12} className="text-[#07875C]" />
//                   </div>

//                   <span className="text-sm text-[#405149]">
//                     {feature}
//                   </span>
//                 </div>
//               ))}
//             </div>

//             <a
//               href="#contact"
//               className="mt-9 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#075E54] px-5 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#07875C]"
//             >
//               Contact Us
//               <ArrowUpRight size={17} />
//             </a>
//           </div>
//         </div>

//         {/* Custom Solution */}
//         <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#E1EAE3] bg-white px-6 py-6 text-center sm:flex-row sm:text-left sm:px-8">
//           <div className="flex items-center gap-4">
//             <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F6EC] text-[#075E54]">
//               <Headphones size={22} />
//             </div>

//             <div>
//               <h3 className="font-bold text-[#172B25]">
//                 Need a Custom Solution?
//               </h3>

//               <p className="mt-1 text-sm text-gray-500">
//                 Let's discuss an automation solution that fits your business.
//               </p>
//             </div>
//           </div>

//           <a
//             href="#contact"
//             className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#075E54] transition-colors hover:text-[#07875C]"
//           >
//             Talk to Our Team
//             <ArrowUpRight size={17} />
//           </a>
//         </div>

//       </div>
//     </section>
//   );
// }

// export default Pricing;


import {
  Check,
  MessageCircle,
  Settings,
  ShieldCheck,
  Headphones,
  Zap,
  Home,
  Code2,
  IndianRupee,
} from "lucide-react";

const plans = [
  {
    name: "Maintenance & Support",
    tagline: "Keep your chatbot running",
    icon: ShieldCheck,
    price: "₹9,000",
    unit: "/3 months",
    pill: "FIRST 3 MONTHS FREE",
    note: "3-month maintenance package",
    features: [
      "Cloud Hosting",
      "Webhook Uptime Monitoring",
      "WhatsApp Template Approvals",
      "Minor Updates & Improvements",
      "Technical Maintenance",
      "Ongoing System Support",
    ],
    cta: "Contact Us",
  },
  {
    name: "Chatbot Setup",
    tagline: "Get your WhatsApp AI chatbot ready",
    icon: Settings,
    price: "₹15,000",
    unit: "one-time",
    note: "One-time setup fee",
    badge: "START HERE",
    features: [
      "Meta WhatsApp API Setup",
      "Product Catalog / Menu Setup",
      "AI-Powered FAQ Bot",
      "Bulk Inquiry Capture",
      "Admin Panel Access",
      "Initial Chatbot Configuration",
    ],
    cta: "Get Started",
    featured: true,
  },
  {
    name: "Custom Solution",
    tagline: "Automation that fits your business",
    icon: Headphones,
    price: "Let's talk",
    note: "Pricing based on your needs",
    features: [
      "Discuss your requirements",
      "Plan your automation",
      "Speak with our team",
    ],
    cta: "Talk to Our Team",
  },
];

const floating = [
  [MessageCircle, "left-[4%] top-24"],
  [Settings, "left-[9%] top-48"],
  [Home, "left-[5%] bottom-48"],
  [IndianRupee, "left-[14%] bottom-8"],
  [Zap, "right-[4%] top-24"],
  [Settings, "right-[3%] top-1/2"],
  [Code2, "right-[7%] bottom-40"],
  [MessageCircle, "right-[16%] bottom-8"],
];

function PlanCard({ plan }) {
  const Icon = plan.icon;
  const { featured } = plan;

  return (
    <article
      className={`relative flex flex-col rounded-3xl p-6 transition duration-300 hover:-translate-y-1 motion-reduce:transition-none ${
        featured
          ? "order-first border border-[#075E54] bg-white shadow-[0_25px_60px_rgba(7,94,84,0.14)] lg:order-none lg:-my-8 lg:py-10"
          : "border border-[#DCEBE0] bg-white"
      }`}
    >
      {plan.badge && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#075E54] px-4 py-1.5 text-[11px] font-bold tracking-wide text-white">
          {plan.badge}
        </span>
      )}

      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E8F6EC] text-[#075E54]">
        <Icon size={22} />
      </div>

      <h3 className="mt-4 text-lg font-extrabold text-[#172B25]">{plan.name}</h3>
      <p className="text-xs text-gray-500">{plan.tagline}</p>

      <p className="mt-5 text-4xl font-black tracking-tight text-[#172B25]">
        {plan.price}
        {plan.unit && <span className="ml-1 text-sm font-medium text-gray-500">{plan.unit}</span>}
      </p>
      <p className="mt-1 text-[11px] text-gray-400">{plan.note}</p>

      {plan.pill && (
        <p className="mt-3 rounded-lg bg-[#E7F7EC] px-3 py-1.5 text-xs font-extrabold text-[#07875C]">
          {plan.pill}
        </p>
      )}

      <ul className="mt-5 flex-1 space-y-3 border-t border-[#E9EFEB] pt-5">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2.5 text-sm text-[#405149]">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#075E54] text-white">
              <Check size={10} strokeWidth={4} />
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className={`mt-7 rounded-xl px-5 py-3 text-center text-sm font-bold transition-colors ${
          featured
            ? "bg-[#075E54] text-white shadow-lg shadow-[#075E54]/25 hover:bg-[#07875C]"
            : "border border-[#DCEBE0] bg-white text-[#075E54] hover:bg-[#075E54] hover:text-white"
        }`}
      >
        {plan.cta}
      </a>
    </article>
  );
}

function Pricing() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[#FAFCFA] px-5 py-20 sm:px-8"
    >
      {floating.map(([Icon, position], i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`absolute hidden h-11 w-11 items-center justify-center rounded-full bg-[#E8F6EC] text-[#075E54] xl:flex ${position}`}
        >
          <Icon size={20} />
        </span>
      ))}

      <div className="relative mx-auto max-w-5xl">
        <h2 className="mb-16 text-center text-4xl font-black tracking-tight text-[#172B25] sm:text-5xl">
          Jeeva AI <span className="text-[#07875C]">Pricing</span>
        </h2>

        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;