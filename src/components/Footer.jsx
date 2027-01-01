
// import {
//   MessageCircle,
//   Phone,
//   Mail,
//   MapPin,
//   ArrowUpRight,
//   Instagram,
//   Linkedin,
//   Facebook,
//   ShieldCheck,
//   FileText,
// } from "lucide-react";

// const quickLinks = [
//   { name: "Home", href: "#home" },
//   { name: "Our Impact", href: "#stats" },
//   { name: "Features", href: "#features" },
//   { name: "How It Works", href: "#how-it-works" },
//   { name: "Live Demo", href: "#demo" },
//   { name: "Pricing", href: "#pricing" },
// ];

// const services = [
//   "WhatsApp AI Chatbot",
//   "Smart Auto Replies",
//   "Lead Management",
//   "Appointment Booking",
//   "Admin Dashboard",
//   "Business Automation",
// ];

// export default function Footer() {
//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className="relative overflow-hidden bg-[#102D27] text-white">

//       {/* Top CTA */}
//       <div className="border-b border-white/10">
//         <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-7 text-center md:flex-row md:text-left lg:px-8">

//           <div>
//             <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#25D366]">
//               Ready to Automate?
//             </p>

//             <h2 className="text-xl font-bold leading-tight sm:text-2xl">
//               Let's Grow Your Business Together.
//             </h2>

//             <p className="mt-1.5 text-sm text-white/60">
//               Make every customer conversation count with WhatsApp AI.
//             </p>
//           </div>

//           <a
//             href="#contact"
//             className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-[#103B2F] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
//           >
//             Get Started Today
//             <ArrowUpRight size={18} />
//           </a>
//         </div>
//       </div>

//       {/* Main Footer */}
//       <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-9 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">

//         {/* Company Info */}
//         <div>
//           <a href="#home" className="inline-flex items-center gap-3">
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#25D366] text-[#103B2F]">
//               <MessageCircle size={25} strokeWidth={2.5} />
//             </div>

//             <div>
//               <h2 className="text-xl font-extrabold tracking-wide">
//                 JeevaAI
//               </h2>

//               <p className="text-[10px] font-semibold tracking-[0.25em] text-[#25D366]">
//                 WHATSAPP AI
//               </p>
//             </div>
//           </a>

//           <p className="mt-4 max-w-xs text-sm leading-6 text-white/60">
//             Automate your business communication and never miss a lead.
//             Smart WhatsApp AI solutions designed to help your business
//             engage, convert and grow.
//           </p>

//           <div className="mt-4 flex items-center gap-3">
//             <a
//               href="https://www.facebook.com/"
//               target="_blank"
//               rel="noreferrer"
//               aria-label="Facebook"
//               className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#103B2F]"
//             >
//               <Facebook size={17} />
//             </a>

//             <a
//               href="https://www.instagram.com/"
//               target="_blank"
//               rel="noreferrer"
//               aria-label="Instagram"
//               className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#103B2F]"
//             >
//               <Instagram size={17} />
//             </a>

//             <a
//               href="https://www.linkedin.com/"
//               target="_blank"
//               rel="noreferrer"
//               aria-label="LinkedIn"
//               className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#103B2F]"
//             >
//               <Linkedin size={17} />
//             </a>
//           </div>
//         </div>

//         {/* Quick Links */}
//         <div>
//           <h3 className="mb-4 text-lg font-bold">
//             Quick Links
//           </h3>

//           <ul className="space-y-2.5">
//             {quickLinks.map((link) => (
//               <li key={link.name}>
//                 <a
//                   href={link.href}
//                   className="group inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-[#25D366]"
//                 >
//                   <span className="h-1.5 w-1.5 rounded-full bg-[#25D366] opacity-0 transition-opacity group-hover:opacity-100" />
//                   {link.name}
//                 </a>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Services */}
//         <div>
//           <h3 className="mb-4 text-lg font-bold">
//             Our Solutions
//           </h3>

//           <ul className="space-y-2.5">
//             {services.map((service) => (
//               <li
//                 key={service}
//                 className="flex items-center gap-3 text-sm text-white/60"
//               >
//                 <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#25D366]" />
//                 {service}
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Contact */}
//         <div>
//           <h3 className="mb-4 text-lg font-bold">
//             Get In Touch
//           </h3>

//           <div className="space-y-4">

//             <a
//               href="tel:+919890669143"
//               className="group flex items-start gap-3"
//             >
//               <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#25D366] transition-colors group-hover:bg-[#25D366] group-hover:text-[#103B2F]">
//                 <Phone size={17} />
//               </div>

//               <div>
//                 <p className="mb-1 text-xs text-white/40">
//                   Call Us
//                 </p>

//                 <p className="text-sm text-white/80 transition-colors group-hover:text-[#25D366]">
//                   +91 8007770031
//                 </p>
//               </div>
//             </a>

//             <a
//               href="mailto:jeeva.voiceai@gmail.com"
//               className="group flex items-start gap-3"
//             >
//               <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#25D366] transition-colors group-hover:bg-[#25D366] group-hover:text-[#103B2F]">
//                 <Mail size={17} />
//               </div>

//               <div>
//                 <p className="mb-1 text-xs text-white/40">
//                   Email Us
//                 </p>

//                 <p className="break-all text-sm text-white/80 transition-colors group-hover:text-[#25D366]">
//                   jeeva.voiceai@gmail.com
//                 </p>
//               </div>
//             </a>

//             <div className="flex items-start gap-3">
//               <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#25D366]">
//                 <MapPin size={17} />
//               </div>

//               <div>
//                 <p className="mb-1 text-xs text-white/40">
//                   Location
//                 </p>

//                 <p className="text-sm text-white/80">
//                   Nashik, Maharashtra, India
//                 </p>
//               </div>
//             </div>
//           </div>

//           <a
//             href="https://wa.me/919890669143"
//             target="_blank"
//             rel="noreferrer"
//             className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 px-5 py-2.5 text-sm font-semibold text-[#25D366] transition-all hover:bg-[#25D366] hover:text-[#103B2F]"
//           >
//             <MessageCircle size={17} />
//             Chat on WhatsApp
//             <ArrowUpRight size={15} />
//           </a>
//         </div>
//       </div>

//       {/* Bottom Footer */}
//       <div className="border-t border-white/10">
//         <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-4 text-center sm:flex-row lg:px-8">

//           <p className="text-xs text-white/45">
//             © {currentYear} JeevaAI. All Rights Reserved.
//           </p>

//           <div className="flex flex-wrap items-center justify-center gap-5">
//             <a
//               href="/privacy-policy"
//               className="inline-flex items-center gap-2 text-xs text-white/50 transition-colors hover:text-[#25D366]"
//             >
//               <ShieldCheck size={14} />
//               Privacy Policy
//             </a>

//             <a
//               href="/terms-and-conditions"
//               className="inline-flex items-center gap-2 text-xs text-white/50 transition-colors hover:text-[#25D366]"
//             >
//               <FileText size={14} />
//               Terms & Conditions
//             </a>

//             <a
//               href="#contact"
//               className="text-xs text-white/50 transition-colors hover:text-[#25D366]"
//             >
//               Contact Us
//             </a>
//           </div>

//           <p className="text-xs font-medium text-white/50">
//             Engage. <span className="text-[#25D366]">Convert.</span> Grow.
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }



import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Instagram,
  Youtube,
  Facebook,
  ShieldCheck,
  FileText,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Our Impact", href: "#stats" },
  { name: "Features", href: "#features" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "Live Demo", href: "#demo" },
  { name: "Pricing", href: "#pricing" },
];

const services = [
  "WhatsApp AI Chatbot",
  "Smart Auto Replies",
  "Lead Management",
  "Appointment Booking",
  "Admin Dashboard",
  "Business Automation",
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#102D27] text-white">

      {/* Top CTA */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-7 text-center md:flex-row md:text-left lg:px-8">

          <div>
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#25D366]">
              Ready to Automate?
            </p>

            <h2 className="text-xl font-bold leading-tight sm:text-2xl">
              Let's Grow Your Business Together.
            </h2>

            <p className="mt-1.5 text-sm text-white/60">
              Make every customer conversation count with WhatsApp AI.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-[#103B2F] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
          >
            Get Started Today
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-9 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">

        {/* Company Info */}
        <div>
          <a href="#home" className="inline-flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#25D366] text-[#103B2F]">
              <MessageCircle size={25} strokeWidth={2.5} />
            </div>

            <div>
              <h2 className="text-xl font-extrabold tracking-wide">
                JeevaAI
              </h2>

              <p className="text-[10px] font-semibold tracking-[0.25em] text-[#25D366]">
                WHATSAPP AI
              </p>
            </div>
          </a>

          <p className="mt-4 max-w-xs text-sm leading-6 text-white/60">
            Automate your business communication and never miss a lead.
            Smart WhatsApp AI solutions designed to help your business
            engage, convert and grow.
          </p>

          {/* Social Media */}
          <div className="mt-4 flex items-center gap-3">

            <a
              href="https://www.facebook.com/share/19mo1x83nk/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#103B2F]"
            >
              <Facebook size={17} />
            </a>

            <a
              href="https://www.instagram.com/jeeva_ai_?utm_source=qr&jplx=MWVndGI1dXpmdWowMw=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#103B2F]"
            >
              <Instagram size={17} />
            </a>

            <a
              href="https://www.youtube.com/@JeevaAi-j1c"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#103B2F]"
            >
              <Youtube size={17} />
            </a>

          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 text-lg font-bold">
            Quick Links
          </h3>

          <ul className="space-y-2.5">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="group inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-[#25D366]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#25D366] opacity-0 transition-opacity group-hover:opacity-100" />
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="mb-4 text-lg font-bold">
            Our Solutions
          </h3>

          <ul className="space-y-2.5">
            {services.map((service) => (
              <li
                key={service}
                className="flex items-center gap-3 text-sm text-white/60"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#25D366]" />
                {service}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-lg font-bold">
            Get In Touch
          </h3>

          <div className="space-y-4">

            {/* Phone */}
            <a
              href="tel:+918007770031"
              className="group flex items-start gap-3"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#25D366] transition-colors group-hover:bg-[#25D366] group-hover:text-[#103B2F]">
                <Phone size={17} />
              </div>

              <div>
                <p className="mb-1 text-xs text-white/40">
                  Call Us
                </p>

                <p className="text-sm text-white/80 transition-colors group-hover:text-[#25D366]">
                  8007770031
                </p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:jeeva.voiceai@gmail.com"
              className="group flex items-start gap-3"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#25D366] transition-colors group-hover:bg-[#25D366] group-hover:text-[#103B2F]">
                <Mail size={17} />
              </div>

              <div>
                <p className="mb-1 text-xs text-white/40">
                  Email Us
                </p>

                <p className="break-all text-sm text-white/80 transition-colors group-hover:text-[#25D366]">
                  support@jeeva.voiceai
                </p>
              </div>
            </a>

            {/* Location */}
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#25D366]">
                <MapPin size={17} />
              </div>

              <div>
                <p className="mb-1 text-xs text-white/40">
                  Location
                </p>

                <p className="text-sm text-white/80">
                  Nashik, Maharashtra, India
                </p>
              </div>
            </div>

          </div>

          {/* WhatsApp */}
          <a
            href="https://wa.me/918007770031"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#25D366]/40 px-5 py-2.5 text-sm font-semibold text-[#25D366] transition-all hover:bg-[#25D366] hover:text-[#103B2F]"
          >
            <MessageCircle size={17} />
            Chat on WhatsApp
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-4 text-center sm:flex-row lg:px-8">

          <p className="text-xs text-white/45">
            © {currentYear} JeevaAI. All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">

            <a
              href="/privacy-policy"
              className="inline-flex items-center gap-2 text-xs text-white/50 transition-colors hover:text-[#25D366]"
            >
              <ShieldCheck size={14} />
              Privacy Policy
            </a>

            <a
              href="/terms-and-conditions"
              className="inline-flex items-center gap-2 text-xs text-white/50 transition-colors hover:text-[#25D366]"
            >
              <FileText size={14} />
              Terms & Conditions
            </a>

            <a
              href="#contact"
              className="text-xs text-white/50 transition-colors hover:text-[#25D366]"
            >
              Contact Us
            </a>

          </div>

          <p className="text-xs font-medium text-white/50">
            Engage. <span className="text-[#25D366]">Convert.</span> Grow.
          </p>

        </div>
      </div>

    </footer>
  );
}
