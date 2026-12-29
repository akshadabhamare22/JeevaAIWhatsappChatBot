
import {
  Check,
  MessageCircle,
  Server,
  ShieldCheck,
  Headphones,
  Settings,
  ArrowRight,
  Sparkles,
  Clock,
} from "lucide-react";

const setupFeatures = [
  "Meta WhatsApp API Setup",
  "Product Catalog / Menu Setup",
  "AI-Powered FAQ Bot",
  "Bulk Inquiry Capture",
  "Admin Panel Access",
  "Initial Chatbot Configuration",
];

const maintenanceFeatures = [
  "Cloud Hosting",
  "Webhook Uptime Monitoring",
  "WhatsApp Template Approvals",
  "Minor Updates & Improvements",
  "Technical Maintenance",
  "Ongoing System Support",
];

function Pricing() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-white px-5 py-24 sm:px-8 lg:px-16"
    >
      {/* Background */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#25D366]/[0.08] blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#128C7E]/[0.07] blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#25D366]/30 bg-[#25D366]/[0.08] px-4 py-2">
            <MessageCircle size={15} className="text-[#075E54]" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#075E54]">
              Simple & Transparent Pricing
            </span>
          </div>

          <h2 className="text-4xl font-black leading-tight tracking-tight text-[#172B25] sm:text-5xl lg:text-6xl">
            Powerful Automation.
            <span className="mt-2 block text-[#075E54]">
              Clear Pricing.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-500 sm:text-lg">
            Get everything you need to automate your WhatsApp business
            communication with a straightforward pricing structure.
          </p>
        </div>

        {/* Special Offer */}
        <div className="relative mb-10 overflow-hidden rounded-3xl bg-[#075E54] p-7 text-white sm:p-10">
          <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/[0.06]" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#25D366]/15 blur-3xl" />

          <div className="relative flex flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-black uppercase tracking-wider text-[#063D32]">
                <Sparkles size={14} />
                Special Launch Offer
              </div>

              <h3 className="text-3xl font-black leading-tight sm:text-4xl">
                First 3 Months
                <span className="block text-[#25D366]">
                  No Maintenance Charges!
                </span>
              </h3>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                Get started with your WhatsApp AI chatbot and enjoy the first
                three months without additional maintenance charges.
              </p>
            </div>

            <div className="shrink-0 rounded-2xl border border-white/15 bg-white/10 px-8 py-6 text-center backdrop-blur-sm">
              <Clock size={25} className="mx-auto mb-2 text-[#25D366]" />
              <p className="text-4xl font-black">3 Months</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-white/65">
                Maintenance Free
              </p>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid items-stretch gap-7 lg:grid-cols-2">

          {/* Setup Card */}
          <div className="relative flex flex-col rounded-[28px] border border-[#DCEAE0] bg-[#F8FBF9] p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(7,94,84,0.10)] sm:p-9">
            <div className="mb-7 flex items-center justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#075E54] text-white">
                <Settings size={25} />
              </div>

              <span className="rounded-full bg-[#E4F5E9] px-4 py-2 text-[10px] font-black uppercase tracking-wider text-[#075E54]">
                One-Time Payment
              </span>
            </div>

            <h3 className="text-2xl font-black text-[#172B25]">
              Chatbot Setup
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-500">
              Everything you need to get your WhatsApp AI chatbot ready for
              your business.
            </p>

            <div className="my-8 border-b border-[#E1ECE5] pb-8">
              <div className="flex items-end gap-2">
                <span className="text-5xl font-black tracking-tight text-[#075E54]">
                  ₹15,000
                </span>
              </div>
              <p className="mt-2 text-xs font-medium text-gray-400">
                One-time setup fee
              </p>
            </div>

            <p className="mb-5 text-xs font-black uppercase tracking-[0.15em] text-[#128C7E]">
              What's Included
            </p>

            <div className="flex-1 space-y-4">
              {setupFeatures.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DDF3E4]">
                    <Check size={14} className="text-[#075E54]" />
                  </div>
                  <span className="text-sm font-medium text-[#34483D]">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="mt-10 inline-flex w-full items-center justify-center gap-3 rounded-full border-2 border-[#075E54] px-6 py-4 text-sm font-bold text-[#075E54] transition-all duration-300 hover:bg-[#075E54] hover:text-white"
            >
              Get Started
              <ArrowRight size={17} />
            </a>
          </div>

          {/* Maintenance Card */}
          <div className="relative flex flex-col overflow-hidden rounded-[28px] border-2 border-[#075E54] bg-white p-7 shadow-[0_20px_60px_rgba(7,94,84,0.10)] sm:p-9">
            <div className="absolute right-0 top-0 rounded-bl-2xl bg-[#075E54] px-5 py-2.5 text-[10px] font-black uppercase tracking-wider text-white">
              Ongoing Support
            </div>

            <div className="mb-7 flex items-center justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25D366]/15 text-[#075E54]">
                <ShieldCheck size={26} />
              </div>
            </div>

            <h3 className="text-2xl font-black text-[#172B25]">
              Maintenance & Support
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-500">
              Keep your chatbot running smoothly with ongoing technical
              maintenance and support.
            </p>

            <div className="my-8 border-b border-[#E1ECE5] pb-8">
              <div className="flex items-end gap-2">
                <span className="text-5xl font-black tracking-tight text-[#075E54]">
                  ₹9,000
                </span>
              </div>
              <p className="mt-2 text-xs font-medium text-gray-400">
                3-month maintenance package
              </p>
            </div>

            <p className="mb-5 text-xs font-black uppercase tracking-[0.15em] text-[#128C7E]">
              What's Included
            </p>

            <div className="flex-1 space-y-4">
              {maintenanceFeatures.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DDF3E4]">
                    <Check size={14} className="text-[#075E54]" />
                  </div>
                  <span className="text-sm font-medium text-[#34483D]">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="mt-10 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#075E54] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#128C7E]"
            >
              Contact Us
              <ArrowRight size={17} />
            </a>
          </div>
        </div>

        {/* Note */}
        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <div className="flex items-center gap-2 text-[#075E54]">
            <Headphones size={17} />
            <span className="text-sm font-bold">
              Need a Custom Solution?
            </span>
          </div>

          <p className="max-w-xl text-sm leading-6 text-gray-500">
            Have specific business requirements? Contact our team to discuss
            a WhatsApp automation solution that fits your needs.
          </p>

          <a
            href="#contact"
            className="mt-2 text-sm font-bold text-[#075E54] underline decoration-[#25D366] decoration-2 underline-offset-4 hover:text-[#128C7E]"
          >
            Talk to Our Team
          </a>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
