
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
  return (
    <section
      id="stats"
      className="relative overflow-hidden bg-white py-20 sm:py-24"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#25D366]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#128C7E]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#25D366]/30 bg-[#F0F8F4] px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#25D366]" />

            <span className="text-xs font-bold uppercase tracking-wider text-[#075E54]">
              Business Made Smarter
            </span>
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#172B25] sm:text-5xl">
            More Conversations.
            <span className="block text-[#075E54]">
              More Possibilities.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
            Give your business the power to respond faster, manage inquiries
            smarter and build better customer relationships with WhatsApp AI
            automation.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className={`group relative overflow-hidden rounded-[26px] border p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(7,94,84,0.10)] ${
                  item.featured
                    ? "border-[#075E54] bg-[#075E54] text-white"
                    : "border-gray-100 bg-[#F8FBF9] text-[#172B25] hover:border-[#25D366]/50"
                }`}
              >
                {/* Decorative Circle */}
                <div
                  className={`absolute -right-12 -top-12 h-36 w-36 rounded-full transition-transform duration-500 group-hover:scale-125 ${
                    item.featured
                      ? "bg-white/5"
                      : "bg-[#25D366]/10"
                  }`}
                />

                {/* Icon */}
                <div
                  className={`relative mb-9 flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 group-hover:rotate-[-6deg] ${
                    item.featured
                      ? "bg-white/15 text-[#25D366]"
                      : "bg-[#25D366]/15 text-[#075E54]"
                  }`}
                >
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                {/* Label */}
                <p
                  className={`relative text-xs font-bold uppercase tracking-wider ${
                    item.featured
                      ? "text-white/65"
                      : "text-[#128C7E]"
                  }`}
                >
                  {item.label}
                </p>

                {/* Main Value */}
                <h3
                  className={`relative mt-3 text-3xl font-bold tracking-tight ${
                    item.featured
                      ? "text-white"
                      : "text-[#075E54]"
                  }`}
                >
                  {item.title}
                </h3>

                {/* Description */}
                <p
                  className={`relative mt-4 min-h-[100px] text-sm leading-7 sm:text-base ${
                    item.featured
                      ? "text-white/75"
                      : "text-gray-500"
                  }`}
                >
                  {item.description}
                </p>

                {/* Bottom Tag */}
                <div
                  className={`relative mt-6 flex items-center justify-between border-t pt-5 ${
                    item.featured
                      ? "border-white/15"
                      : "border-[#075E54]/10"
                  }`}
                >
                  <span
                    className={`text-xs font-bold ${
                      item.featured
                        ? "text-[#b8f5d0]"
                        : "text-[#075E54]"
                    }`}
                  >
                    {item.tag}
                  </span>

                  <ArrowUpRight
                    size={18}
                    className={`transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${
                      item.featured
                        ? "text-[#25D366]"
                        : "text-[#128C7E]"
                    }`}
                  />
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
