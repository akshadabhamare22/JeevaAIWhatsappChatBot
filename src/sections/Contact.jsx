
// import { useState } from "react";
// import {
//   MessageCircle,
//   Phone,
//   Mail,
//   MapPin,
//   ArrowUpRight,
//   Send,
//   User,
//   Building2,
//   CheckCircle2,
// } from "lucide-react";

// function Contact() {
//   const [formData, setFormData] = useState({
//     name: "",
//     business: "",
//     phone: "",
//     email: "",
//     requirements: "",
//   });

//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//     setError("");
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
//       setError("Please enter a valid 10-digit Indian mobile number.");
//       return;
//     }

//     const message = `Hello Softcrowd Technologies!

// I am interested in your WhatsApp AI Chatbot solution.

// Name: ${formData.name}
// Business Name: ${formData.business}
// Phone: ${formData.phone}
// Email: ${formData.email || "Not provided"}
// Requirements: ${formData.requirements || "Not specified"}

// Please contact me with more details.`;

//     const whatsappURL = `https://wa.me/919890669143?text=${encodeURIComponent(
//       message
//     )}`;

//     window.open(whatsappURL, "_blank", "noopener,noreferrer");
//   };

//   const contactDetails = [
//     {
//       icon: Phone,
//       title: "Phone",
//       value: "+91 8007770031",
//       link: "tel:+919890669143",
//     },
//     {
//       icon: Mail,
//       title: "Email",
//       value: "jeeva.voiceai@gmail.com",
//       link: "mailto:jeeva.voiceai@gmail.com",
//     },
//     {
//       icon: MapPin,
//       title: "Location",
//       value: "Nashik, Maharashtra, India",
//       link: null,
//     },
//   ];

//   const inputClass =
//     "w-full bg-transparent py-3 text-sm text-[#172B25] outline-none placeholder:text-gray-400";

//   const fieldClass =
//     "mt-2 flex items-center gap-3 border-b border-[#DDE8E0] transition-colors duration-300 focus-within:border-[#128C7E]";

//   return (
//     <section
//       id="contact"
//       className="bg-white px-5 py-20 sm:px-8 lg:px-16 lg:py-28"
//     >
//       <div className="mx-auto max-w-7xl">

//         {/* Centered Heading */}
//         <div className="mb-16 flex flex-col items-center text-center">

//           <div className="mb-5 flex items-center justify-center gap-2 text-[#128C7E]">
//             <span className="h-[2px] w-8 bg-[#25D366]" />

//             <span className="text-xs font-bold uppercase tracking-wider">
//               Get in touch
//             </span>

//             <span className="h-[2px] w-8 bg-[#25D366]" />
//           </div>

//           <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#172B25] sm:text-5xl">
//             Let's make your
//             <span className="block text-[#128C7E]">
//               business smarter.
//             </span>
//           </h2>

//           <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
//             Have a project in mind? Tell us what you need.
//             We'll help you find the right WhatsApp automation solution.
//           </p>
//         </div>

//         {/* Main Layout */}
//         <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

//           {/* Contact Information */}
//           <div className="flex flex-col">
//             <div>
//               <div className="mb-8 flex items-center gap-3">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E9F8EF] text-[#128C7E]">
//                   <MessageCircle size={19} />
//                 </div>

//                 <div>
//                   <h3 className="text-base font-bold text-[#172B25]">
//                     Contact Information
//                   </h3>

//                   <p className="text-sm leading-7 text-gray-500">
//                     We'd love to hear from you.
//                   </p>
//                 </div>
//               </div>

//               <div className="space-y-0">
//                 {contactDetails.map((item) => {
//                   const Icon = item.icon;

//                   return (
//                     <div
//                       key={item.title}
//                       className="flex items-center gap-4 border-b border-[#EAF0EB] py-5"
//                     >
//                       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F3F8F4] text-[#128C7E]">
//                         <Icon size={17} />
//                       </div>

//                       <div className="min-w-0">
//                         <p className="text-xs font-medium text-gray-400">
//                           {item.title}
//                         </p>

//                         {item.link ? (
//                           <a
//                             href={item.link}
//                             className="mt-1 block break-all text-sm font-bold text-[#263B32] transition hover:text-[#128C7E]"
//                           >
//                             {item.value}
//                           </a>
//                         ) : (
//                           <p className="mt-1 text-sm font-bold text-[#263B32]">
//                             {item.value}
//                           </p>
//                         )}
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* WhatsApp CTA */}
//             <a
//               href="https://wa.me/919890669143"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="mt-9 inline-flex w-fit items-center gap-3 rounded-full bg-[#E9F8EF] px-5 py-3 text-sm font-bold text-[#075E54] transition-all duration-300 hover:bg-[#25D366]"
//             >
//               <MessageCircle size={18} />
//               Chat with us
//               <ArrowUpRight size={16} />
//             </a>

//             <div className="mt-auto hidden pt-14 lg:block">
//               <p className="text-xs font-bold uppercase tracking-wider text-gray-300">
//                 Engage. Convert. Grow.
//               </p>
//             </div>
//           </div>

//           {/* Contact Form */}
//           <div className="border-t border-[#E6EEE8] pt-8 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
//             <div className="mb-9">
//               <p className="text-xs font-bold uppercase tracking-wider text-[#128C7E]">
//                 Start a conversation
//               </p>

//               <h3 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#172B25] sm:text-4xl">
//                 Tell us about your project.
//               </h3>

//               <p className="mt-3 text-sm leading-7 text-gray-500 sm:text-base">
//                 Fill in the details below and we'll get back to you.
//               </p>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-7">

//               {/* Name & Business */}
//               <div className="grid gap-7 sm:grid-cols-2">
//                 <div>
//                   <label className="text-xs font-bold text-[#263B32]">
//                     Your Name <span className="text-[#128C7E]">*</span>
//                   </label>

//                   <div className={fieldClass}>
//                     <User size={16} className="text-[#128C7E]" />

//                     <input
//                       type="text"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       placeholder="Enter your name"
//                       required
//                       className={inputClass}
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label className="text-xs font-bold text-[#263B32]">
//                     Business Name <span className="text-[#128C7E]">*</span>
//                   </label>

//                   <div className={fieldClass}>
//                     <Building2 size={16} className="text-[#128C7E]" />

//                     <input
//                       type="text"
//                       name="business"
//                       value={formData.business}
//                       onChange={handleChange}
//                       placeholder="Your business name"
//                       required
//                       className={inputClass}
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* Phone & Email */}
//               <div className="grid gap-7 sm:grid-cols-2">
//                 <div>
//                   <label className="text-xs font-bold text-[#263B32]">
//                     Phone Number <span className="text-[#128C7E]">*</span>
//                   </label>

//                   <div className={fieldClass}>
//                     <Phone size={16} className="text-[#128C7E]" />

//                     <input
//                       type="tel"
//                       name="phone"
//                       value={formData.phone}
//                       onChange={handleChange}
//                       placeholder="10-digit mobile number"
//                       maxLength={10}
//                       required
//                       className={inputClass}
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label className="text-xs font-bold text-[#263B32]">
//                     Email Address
//                   </label>

//                   <div className={fieldClass}>
//                     <Mail size={16} className="text-[#128C7E]" />

//                     <input
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       placeholder="you@example.com"
//                       className={inputClass}
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* Requirements */}
//               <div>
//                 <label className="text-xs font-bold text-[#263B32]">
//                   Your Requirements
//                 </label>

//                 <textarea
//                   name="requirements"
//                   value={formData.requirements}
//                   onChange={handleChange}
//                   rows={4}
//                   placeholder="Tell us about your WhatsApp automation needs..."
//                   className="mt-3 w-full resize-none border-b border-[#DDE8E0] bg-transparent py-3 text-sm leading-7 text-[#172B25] outline-none transition-colors placeholder:text-gray-400 focus:border-[#128C7E]"
//                 />
//               </div>

//               {/* Error */}
//               {error && (
//                 <p className="text-xs font-bold text-red-600">
//                   {error}
//                 </p>
//               )}

//               {/* Submit */}
//               <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//                 <button
//                   type="submit"
//                   className="inline-flex items-center justify-center gap-3 rounded-full bg-[#075E54] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#128C7E]"
//                 >
//                   Send Inquiry
//                   <Send size={16} />
//                 </button>

//                 <p className="flex items-center gap-2 text-xs font-medium text-gray-400">
//                   <CheckCircle2 size={15} className="shrink-0 text-[#128C7E]" />
//                   Sent securely through WhatsApp
//                 </p>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Contact;


// import { useEffect, useRef, useState } from "react";
// import { Phone, Mail, MapPin, Send, Bot, RotateCcw } from "lucide-react";

// const WHATSAPP = "919890669143";

// const questions = [
//   { key: "name", ask: "Hi! What's your name?", hint: "Enter your name" },
//   { key: "business", ask: "Nice to meet you. What's your business called?", hint: "Business name" },
//   { key: "phone", ask: "Which mobile number can we reach you on?", hint: "10-digit mobile number", type: "tel" },
//   { key: "email", ask: "Your email address? You can skip this.", hint: "you@example.com", type: "email", optional: true },
//   { key: "requirements", ask: "What would you like your chatbot to do?", hint: "Your requirements", optional: true },
// ];

// const contacts = [
//   { icon: Phone, value: "+91 8007770031", link: "tel:+919890669143" },
//   { icon: Mail, value: "jeeva.voiceai@gmail.com", link: "mailto:jeeva.voiceai@gmail.com" },
//   { icon: MapPin, value: "Nashik, Maharashtra, India" },
// ];

// function Bubble({ mine, children }) {
//   return (
//     <p
//       className={`max-w-[85%] break-words rounded-2xl px-4 py-2.5 text-sm leading-6 text-[#172B25] shadow-sm ${
//         mine ? "self-end rounded-tr-sm bg-[#D9FDD3]" : "self-start rounded-tl-sm bg-white"
//       }`}
//     >
//       {children}
//     </p>
//   );
// }

// function Contact() {
//   const [answers, setAnswers] = useState([]);
//   const [text, setText] = useState("");
//   const [error, setError] = useState("");
//   const chatRef = useRef(null);

//   const step = answers.length;
//   const current = questions[step];

//   // Keep the newest message in view without moving the page
//   useEffect(() => {
//     chatRef.current.scrollTop = chatRef.current.scrollHeight;
//   }, [step]);

//   const reply = (value) => {
//     setAnswers([...answers, value]);
//     setText("");
//     setError("");
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const value = text.trim();

//     if (!value) {
//       if (!current.optional) setError("Please type your answer.");
//       else reply("");
//       return;
//     }
//     if (current.key === "phone" && !/^[6-9]\d{9}$/.test(value)) {
//       setError("Please enter a valid 10-digit Indian mobile number.");
//       return;
//     }
//     reply(value);
//   };

//   const sendToWhatsApp = () => {
//     const [name, business, phone, email, requirements] = answers;
//     const message = `Hello Softcrowd Technologies!

// I am interested in your WhatsApp AI Chatbot solution.

// Name: ${name}
// Business Name: ${business}
// Phone: ${phone}
// Email: ${email || "Not provided"}
// Requirements: ${requirements || "Not specified"}

// Please contact me with more details.`;

//     window.open(
//       `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,
//       "_blank",
//       "noopener,noreferrer"
//     );
//   };

//   return (
//     <section id="contact" className="bg-[#FAFCFA] px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
//       <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
//         <div>
//           <h2 className="text-4xl font-black leading-tight tracking-tight text-[#172B25] sm:text-6xl">
//             Chat with us, the way your customers will chat with you.
//           </h2>
//           <p className="mt-5 max-w-md text-base leading-7 text-gray-500">
//             Answer a few quick questions and send your enquiry on WhatsApp.
//           </p>
//           <ul className="mt-8 space-y-4">
//             {contacts.map(({ icon: Icon, value, link }) => (
//               <li key={value} className="flex items-center gap-3 text-sm font-bold text-[#172B25]">
//                 <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F6EC] text-[#075E54]">
//                   <Icon size={17} />
//                 </span>
//                 {link ? (
//                   <a href={link} className="break-all hover:text-[#07875C]">{value}</a>
//                 ) : (
//                   value
//                 )}
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Chat window */}
//         <div className="mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border-8 border-[#172B25] bg-[#ECE5DD] shadow-2xl">
//           <div className="flex items-center gap-3 bg-[#075E54] px-5 py-4 text-white">
//             <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]">
//               <Bot size={22} />
//             </span>
//             <div className="flex-1">
//               <p className="font-bold">Softcrowd Assistant</p>
//               <p className="text-xs text-white/70">Automated enquiry chat</p>
//             </div>
//             <button
//               type="button"
//               aria-label="Start again"
//               onClick={() => {
//                 setAnswers([]);
//                 setText("");
//                 setError("");
//               }}
//             >
//               <RotateCcw size={18} />
//             </button>
//           </div>

//           <div ref={chatRef} aria-live="polite" className="flex h-[420px] flex-col gap-2 overflow-y-auto p-4">
//             {questions.slice(0, step + 1).map((q, i) => (
//               <div key={q.key} className="flex flex-col gap-2">
//                 <Bubble>{q.ask}</Bubble>
//                 {i < step && <Bubble mine>{answers[i] || "Skipped"}</Bubble>}
//               </div>
//             ))}
//             {!current && <Bubble>Thank you! Tap the button below, then press send in WhatsApp.</Bubble>}
//             {error && (
//               <p role="alert" className="text-center text-xs font-bold text-red-600">{error}</p>
//             )}
//           </div>

//           <div className="bg-white p-3">
//             {current ? (
//               <form onSubmit={handleSubmit} className="flex gap-2">
//                 <input
//                   type={current.type || "text"}
//                   value={text}
//                   onChange={(e) => {
//                     setText(e.target.value);
//                     setError("");
//                   }}
//                   maxLength={current.key === "phone" ? 10 : 300}
//                   placeholder={current.hint}
//                   aria-label={current.ask}
//                   className="min-w-0 flex-1 rounded-full bg-[#F3F8F4] px-4 py-3 text-sm text-[#172B25] outline-none focus:ring-2 focus:ring-[#07875C]"
//                 />
//                 <button
//                   type="submit"
//                   aria-label={current.optional && !text.trim() ? "Skip" : "Send answer"}
//                   className="flex h-12 min-w-12 items-center justify-center rounded-full bg-[#075E54] px-3 text-sm font-bold text-white hover:bg-[#07875C]"
//                 >
//                   {current.optional && !text.trim() ? "Skip" : <Send size={18} />}
//                 </button>
//               </form>
//             ) : (
//               <button
//                 type="button"
//                 onClick={sendToWhatsApp}
//                 className="flex w-full items-center justify-center gap-3 rounded-full bg-[#25D366] py-4 font-black text-[#063D35] hover:bg-[#1FBF5B]"
//               >
//                 Send on WhatsApp
//                 <Send size={18} />
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Contact;


import { useEffect, useRef, useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  Bot,
  RotateCcw,
} from "lucide-react";

const WHATSAPP = "918007770031";

const questions = [
  {
    key: "name",
    ask: "Hi! What's your name?",
    hint: "Enter your name",
  },
  {
    key: "business",
    ask: "Nice to meet you! What's your business called?",
    hint: "Business name",
  },
  {
    key: "phone",
    ask: "Which mobile number can we reach you on?",
    hint: "10-digit mobile number",
    type: "tel",
  },
  {
    key: "email",
    ask: "What's your email address? You can skip this.",
    hint: "you@example.com",
    type: "email",
    optional: true,
  },
  {
    key: "requirements",
    ask: "What would you like Jeeva AI to do for your business?",
    hint: "Tell us your requirements",
    optional: true,
  },
];

const contacts = [
  {
    icon: Phone,
    value: "8007770031",
    link: "tel:+918007770031",
  },
{
  icon: Mail,
  value: "jeeva.voiceai@gmail.com",
  link: "https://mail.google.com/mail/?view=cm&fs=1&to=jeeva.voiceai@gmail.com",
},
  {
    icon: MapPin,
    value: "Nashik, Maharashtra, India",
  },
];

function Bubble({ mine, children }) {
  return (
    <p
      className={`max-w-[85%] break-words rounded-2xl px-4 py-2.5 text-sm leading-6 text-[#172B25] shadow-sm ${
        mine
          ? "self-end rounded-tr-sm bg-[#D9FDD3]"
          : "self-start rounded-tl-sm bg-white"
      }`}
    >
      {children}
    </p>
  );
}

function Contact() {
  const [answers, setAnswers] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const chatRef = useRef(null);

  const step = answers.length;
  const current = questions[step];

  // Auto-scroll chat when messages change
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTo({
        top: chatRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [answers, error]);

  const reply = (value) => {
    setAnswers((prev) => [...prev, value]);
    setText("");
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!current) return;

    const value = text.trim();

    if (!value) {
      if (!current.optional) {
        setError("Please type your answer.");
      } else {
        reply("");
      }
      return;
    }

    if (current.key === "phone" && !/^[6-9]\d{9}$/.test(value)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (
      current.key === "email" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      setError("Please enter a valid email address.");
      return;
    }

    reply(value);
  };

  const resetChat = () => {
    setAnswers([]);
    setText("");
    setError("");
  };

  const sendToWhatsApp = () => {
    const [name, business, phone, email, requirements] = answers;

    const message = `Hello Jeeva AI Team!

I am interested in your WhatsApp AI Chatbot solution.

Name: ${name}
Business Name: ${business}
Phone: ${phone}
Email: ${email || "Not provided"}
Requirements: ${requirements || "Not specified"}

Please contact me with more details.

Thank you!
`;

    const whatsappURL = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="bg-[#FAFCFA] px-5 py-20 sm:px-8 lg:px-16 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">

        {/* Contact Information */}
        <div>
          <h2 className="text-4xl font-black leading-tight tracking-tight text-[#172B25] sm:text-6xl">
            Chat with us, the way your customers will chat with you.
          </h2>

          <p className="mt-5 max-w-md text-base leading-7 text-gray-500">
            Have questions about Jeeva AI? Answer a few quick questions
            and send your enquiry directly to our WhatsApp team.
          </p>

          <ul className="mt-8 space-y-4">
            {contacts.map(({ icon: Icon, value, link }) => (
              <li
                key={value}
                className="flex items-center gap-3 text-sm font-bold text-[#172B25]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F6EC] text-[#075E54]">
                  <Icon size={17} />
                </span>

                {link ? (
                  <a
                    href={link}
                    className="break-all transition-colors hover:text-[#07875C]"
                  >
                    {value}
                  </a>
                ) : (
                  value
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Chat Window */}
        <div className="mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border-8 border-[#172B25] bg-[#ECE5DD] shadow-2xl">

          {/* Chat Header */}
          <div className="flex items-center gap-3 bg-[#075E54] px-5 py-4 text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]">
              <Bot size={22} />
            </span>

            <div className="flex-1">
              <p className="font-bold">Jeeva AI Assistant</p>
              <p className="text-xs text-white/70">
                Online | Automated Enquiry Chat
              </p>
            </div>

            <button
              type="button"
              aria-label="Start conversation again"
              title="Start again"
              onClick={resetChat}
              className="rounded-full p-2 transition-colors hover:bg-white/10"
            >
              <RotateCcw size={18} />
            </button>
          </div>

          {/* Chat Messages */}
          <div
            ref={chatRef}
            aria-live="polite"
            className="flex h-[420px] flex-col gap-2 overflow-y-auto p-4"
          >
            {questions.slice(0, step + 1).map((q, i) => (
              <div key={q.key} className="flex flex-col gap-2">
                <Bubble>{q.ask}</Bubble>

                {i < step && (
                  <Bubble mine>
                    {answers[i] || "Skipped"}
                  </Bubble>
                )}
              </div>
            ))}

            {!current && (
              <Bubble>
                Thank you for your interest in Jeeva AI!
                Tap the button below to send your enquiry directly
                to our WhatsApp team.
              </Bubble>
            )}

            {error && (
              <p
                role="alert"
                className="text-center text-xs font-bold text-red-600"
              >
                {error}
              </p>
            )}
          </div>

          {/* Chat Input */}
          <div className="bg-white p-3">
            {current ? (
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  type={current.type || "text"}
                  value={text}
                  onChange={(e) => {
                    const value = e.target.value;

                    if (
                      current.key === "phone" &&
                      !/^\d*$/.test(value)
                    ) {
                      return;
                    }

                    setText(value);
                    setError("");
                  }}
                  maxLength={
                    current.key === "phone" ? 10 : 300
                  }
                  placeholder={current.hint}
                  aria-label={current.ask}
                  className="min-w-0 flex-1 rounded-full bg-[#F3F8F4] px-4 py-3 text-sm text-[#172B25] outline-none focus:ring-2 focus:ring-[#07875C]"
                />

                <button
                  type="submit"
                  aria-label={
                    current.optional && !text.trim()
                      ? "Skip question"
                      : "Send answer"
                  }
                  className="flex h-12 min-w-12 items-center justify-center rounded-full bg-[#075E54] px-3 text-sm font-bold text-white transition-colors hover:bg-[#07875C]"
                >
                  {current.optional && !text.trim() ? (
                    "Skip"
                  ) : (
                    <Send size={18} />
                  )}
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={sendToWhatsApp}
                className="flex w-full items-center justify-center gap-3 rounded-full bg-[#25D366] py-4 font-black text-[#063D35] transition-all hover:bg-[#1FBF5B]"
              >
                Send Enquiry on WhatsApp
                <Send size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
