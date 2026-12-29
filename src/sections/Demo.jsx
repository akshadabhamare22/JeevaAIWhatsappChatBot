
// import { useState } from "react";
// import {
//   MessageCircle,
//   Send,
//   Bot,
//   User,
//   CheckCheck,
//   RotateCcw,
//   Smartphone,
// } from "lucide-react";

// const quickQuestions = [
//   "What services do you offer?",
//   "What are your business hours?",
//   "I want to book an appointment.",
//   "Can I speak in Marathi?",
// ];

// const responses = {
//   "What services do you offer?":
//     "We offer smart WhatsApp automation, customer support, lead capture, appointment booking and much more! How can we help your business?",
//   "What are your business hours?":
//     "Our AI assistant is available 24/7 to answer your questions. You can send us a message anytime!",
//   "I want to book an appointment.":
//     "Absolutely! 😊 Please share your name, preferred date and contact number. Our team will help you with the appointment.",
//   "Can I speak in Marathi?":
//     "हो नक्कीच! 😊 तुम्ही आमच्याशी मराठी, हिंदी, इंग्रजी किंवा Hinglish मध्ये संवाद साधू शकता.",
// };

// function Demo() {
//   const [messages, setMessages] = useState([
//     {
//       id: 1,
//       sender: "bot",
//       text: "Hello! 👋 Welcome to Softcrowd Technologies. I'm your AI assistant. How can I help you today?",
//       time: "Now",
//     },
//   ]);

//   const [selectedQuestion, setSelectedQuestion] = useState("");
//   const [input, setInput] = useState("");

//   const sendMessage = (question) => {
//     const message = question.trim();

//     if (!message) return;

//     const reply =
//       responses[message] ||
//       "Thanks for reaching out! 😊 I've received your message. Please share a few more details so I can assist you better.";

//     const currentTime = new Date().toLocaleTimeString([], {
//       hour: "2-digit",
//       minute: "2-digit",
//     });

//     setMessages((prev) => [
//       ...prev,
//       {
//         id: Date.now(),
//         sender: "user",
//         text: message,
//         time: currentTime,
//       },
//       {
//         id: Date.now() + 1,
//         sender: "bot",
//         text: reply,
//         time: currentTime,
//       },
//     ]);

//     setSelectedQuestion(message);
//     setInput("");
//   };

//   const resetChat = () => {
//     setMessages([
//       {
//         id: 1,
//         sender: "bot",
//         text: "Hello! 👋 Welcome to Softcrowd Technologies. I'm your AI assistant. How can I help you today?",
//         time: "Now",
//       },
//     ]);
//     setSelectedQuestion("");
//     setInput("");
//   };

//   return (
//     <section
//       id="demo"
//       className="relative overflow-hidden bg-white px-5 py-24 sm:px-8 lg:px-16"
//     >
//       {/* Background */}
//       <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#25D366]/[0.08] blur-[110px]" />
//       <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#128C7E]/[0.07] blur-[110px]" />

//       <div className="relative mx-auto max-w-7xl">
//         {/* Heading */}
//         <div className="mx-auto mb-16 max-w-3xl text-center">
//           <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#25D366]/30 bg-[#25D366]/[0.08] px-4 py-2">
//             <MessageCircle size={15} className="text-[#075E54]" />
//             <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#075E54]">
//               Experience the Chatbot
//             </span>
//           </div>

//           <h2 className="text-4xl font-black leading-tight tracking-tight text-[#172B25] sm:text-5xl lg:text-6xl">
//             See AI Automation
//             <span className="mt-2 block text-[#075E54]">
//               in Action.
//             </span>
//           </h2>

//           <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-500 sm:text-lg">
//             Don't just imagine how it works. Try our interactive WhatsApp
//             chatbot demo and experience automated conversations yourself.
//           </p>
//         </div>

//         {/* Demo Layout */}
//         <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

//           {/* Left Content */}
//           <div>
//             <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#128C7E]">
//               Interactive Preview
//             </span>

//             <h3 className="mt-5 text-3xl font-black leading-tight text-[#172B25] sm:text-4xl">
//               A Smarter Way to
//               <span className="block text-[#075E54]">
//                 Talk to Customers.
//               </span>
//             </h3>

//             <p className="mt-6 max-w-lg text-base leading-8 text-gray-500">
//               Your AI chatbot handles customer questions, shares business
//               information and collects inquiries automatically — all through
//               WhatsApp.
//             </p>

//             {/* Highlights */}
//             <div className="mt-9 space-y-5">
//               {[
//                 "Instant automated responses",
//                 "Supports English, Hindi, Marathi & Hinglish",
//                 "Collects customer inquiries",
//                 "Available around the clock",
//               ].map((item, index) => (
//                 <div key={index} className="flex items-center gap-4">
//                   <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#25D366]/15">
//                     <CheckCheck size={15} className="text-[#075E54]" />
//                   </div>

//                   <span className="text-sm font-semibold text-[#263B32]">
//                     {item}
//                   </span>
//                 </div>
//               ))}
//             </div>

//             <a
//               href="#contact"
//               className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#075E54] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#128C7E]"
//             >
//               Get Your Own Chatbot
//               <Send size={17} />
//             </a>
//           </div>

//           {/* Right WhatsApp Chat */}
//           <div className="mx-auto w-full max-w-[430px]">
//             <div className="overflow-hidden rounded-[30px] border border-[#DDE9E1] bg-white shadow-[0_25px_80px_rgba(7,94,84,0.16)]">

//               {/* Chat Header */}
//               <div className="flex items-center justify-between bg-[#075E54] px-5 py-5 text-white">
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15">
//                     <Bot size={23} />
//                   </div>

//                   <div>
//                     <h4 className="text-sm font-bold">
//                       Softcrowd AI Assistant
//                     </h4>
//                     <p className="mt-1 flex items-center gap-1.5 text-[11px] text-white/75">
//                       <span className="h-2 w-2 rounded-full bg-[#25D366]" />
//                       Online • Typically replies instantly
//                     </p>
//                   </div>
//                 </div>

//                 <button
//                   onClick={resetChat}
//                   title="Reset conversation"
//                   className="rounded-full p-2 transition hover:bg-white/15"
//                 >
//                   <RotateCcw size={17} />
//                 </button>
//               </div>

//               {/* Chat Body */}
//               <div
//                 className="flex h-[390px] flex-col gap-4 overflow-y-auto bg-[#EAF3EC] p-4"
//                 style={{
//                   backgroundImage:
//                     "radial-gradient(#B8D6C1 0.7px, transparent 0.7px)",
//                   backgroundSize: "15px 15px",
//                 }}
//               >
//                 {messages.map((message) => (
//                   <div
//                     key={message.id}
//                     className={`flex ${
//                       message.sender === "user"
//                         ? "justify-end"
//                         : "justify-start"
//                     }`}
//                   >
//                     <div
//                       className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm ${
//                         message.sender === "user"
//                           ? "rounded-br-sm bg-[#D5F8D8]"
//                           : "rounded-bl-sm bg-white"
//                       }`}
//                     >
//                       <div className="mb-1 flex items-center gap-1.5">
//                         {message.sender === "bot" ? (
//                           <Bot size={12} className="text-[#075E54]" />
//                         ) : (
//                           <User size={12} className="text-[#128C7E]" />
//                         )}

//                         <span className="text-[10px] font-bold text-[#075E54]">
//                           {message.sender === "bot" ? "AI Assistant" : "You"}
//                         </span>
//                       </div>

//                       <p className="text-[13px] leading-6 text-[#263B32]">
//                         {message.text}
//                       </p>

//                       <div className="mt-1 flex items-center justify-end gap-1">
//                         <span className="text-[9px] text-gray-400">
//                           {message.time}
//                         </span>

//                         {message.sender === "user" && (
//                           <CheckCheck
//                             size={13}
//                             className="text-[#128C7E]"
//                           />
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Quick Questions */}
//               <div className="border-t border-[#E7EFE9] bg-white p-4">
//                 <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-gray-400">
//                   Try asking
//                 </p>

//                 <div className="flex flex-wrap gap-2">
//                   {quickQuestions.map((question) => (
//                     <button
//                       key={question}
//                       onClick={() => sendMessage(question)}
//                       className={`rounded-full border px-3 py-2 text-[11px] font-semibold transition-all duration-200 ${
//                         selectedQuestion === question
//                           ? "border-[#075E54] bg-[#075E54] text-white"
//                           : "border-[#CDE5D4] bg-[#F5FAF7] text-[#075E54] hover:border-[#25D366] hover:bg-[#E8F7EC]"
//                       }`}
//                     >
//                       {question}
//                     </button>
//                   ))}
//                 </div>

//                 {/* Input */}
//                 <form
//                   onSubmit={(e) => {
//                     e.preventDefault();
//                     sendMessage(input);
//                   }}
//                   className="mt-4 flex items-center gap-2 rounded-full border border-[#DCE9E0] bg-[#F7FAF8] p-2 pl-4"
//                 >
//                   <input
//                     type="text"
//                     value={input}
//                     onChange={(e) => setInput(e.target.value)}
//                     placeholder="Type your message..."
//                     className="min-w-0 flex-1 bg-transparent text-sm text-[#172B25] outline-none placeholder:text-gray-400"
//                   />

//                   <button
//                     type="submit"
//                     disabled={!input.trim()}
//                     className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#075E54] text-white transition hover:bg-[#25D366] hover:text-[#075E54] disabled:cursor-not-allowed disabled:opacity-40"
//                   >
//                     <Send size={16} />
//                   </button>
//                 </form>
//               </div>
//             </div>

//             <p className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-gray-400">
//               <Smartphone size={14} />
//               Interactive website preview — not a live WhatsApp connection.
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Demo;
import { useState, useRef, useEffect } from "react";
import {
  Send,
  Bot,
  User,
  CheckCheck,
  RotateCcw,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const quickQuestions = [
  "What services do you offer?",
  "What are your business hours?",
  "I want to book an appointment.",
  "Can I speak in Marathi?",
];

const responses = {
  "What services do you offer?":
    "We offer smart WhatsApp automation, customer support, lead capture, appointment booking and much more! How can we help your business?",

  "What are your business hours?":
    "Our AI assistant is available 24/7 to answer your questions. You can send us a message anytime!",

  "I want to book an appointment.":
    "Absolutely! 😊 Please share your name, preferred date and contact number. Our team will help you with the appointment.",

  "Can I speak in Marathi?":
    "हो नक्कीच! 😊 तुम्ही आमच्याशी मराठी, हिंदी, इंग्रजी किंवा Hinglish मध्ये संवाद साधू शकता.",
};

const initialMessages = [
  {
    id: 1,
    sender: "bot",
    text: "Hello! 👋 Welcome! I am Jeeva AI. How can I help you today?",
    time: "Now",
  },
];

function Demo() {
  const [messages, setMessages] = useState(initialMessages);
  const [selectedQuestion, setSelectedQuestion] = useState("");
  const [input, setInput] = useState("");

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (question) => {
    const message = question.trim();

    if (!message) return;

    const reply =
      responses[message] ||
      "Thanks for reaching out! 😊 I've received your message. Please share a few more details so I can assist you better.";

    const currentTime = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: "user",
        text: message,
        time: currentTime,
      },
      {
        id: Date.now() + 1,
        sender: "bot",
        text: reply,
        time: currentTime,
      },
    ]);

    setSelectedQuestion(message);
    setInput("");
  };

  const resetChat = () => {
    setMessages(initialMessages);
    setSelectedQuestion("");
    setInput("");
  };

  return (
    <section
      id="demo"
      className="overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Centered Heading */}
        <div className="mb-16 flex flex-col items-center text-center">

          <div className="mb-5 flex items-center justify-center gap-2 text-[#128C7E]">
            <span className="h-[2px] w-8 bg-[#25D366]" />
            <span className="text-xs font-bold uppercase tracking-[0.16em]">
              Try Jeeva AI
            </span>
            <span className="h-[2px] w-8 bg-[#25D366]" />
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#172B25] sm:text-5xl">
            Don't just see it.
            <span className="block text-[#07875C]">
              Experience it.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
            Explore how Jeeva AI responds to customer enquiries,
            understands different languages and makes conversations easier.
          </p>
        </div>

        {/* Demo Layout */}
        <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCEBE0] bg-white px-4 py-2 text-xs font-bold text-[#075E54]">
              <Sparkles size={15} />
              Interactive Chatbot Preview
            </div>

            <h3 className="mt-7 max-w-md text-3xl font-bold leading-tight tracking-tight text-[#172B25] sm:text-4xl">
              Conversations that
              <span className="text-[#07875C]"> work smarter.</span>
            </h3>

            <p className="mt-5 max-w-md text-sm leading-7 text-gray-500 sm:text-base">
              From answering questions to collecting enquiries,
              Jeeva AI helps your organisation stay connected with
              people through WhatsApp.
            </p>

            {/* Highlights */}
            <div className="mt-9 space-y-4">
              {[
                "Instant automated responses",
                "English, Hindi and Marathi support",
                "Capture and manage enquiries",
                "Available around the clock",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E8F7ED] text-[#128C7E]">
                    <CheckCheck size={14} />
                  </span>

                  <span className="text-sm font-medium text-[#344B41]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="mt-10 inline-flex items-center gap-2 rounded-xl bg-[#075E54] px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#07875C]"
            >
              Get Your Own Chatbot
              <ArrowUpRight size={17} />
            </a>
          </div>

          {/* Chat Preview */}
          <div className="mx-auto w-full max-w-[470px]">
            <div className="overflow-hidden rounded-2xl border border-[#E1EAE3] bg-white">

              {/* Chat Header */}
              <div className="flex items-center justify-between border-b border-[#EDF2EE] px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#075E54] text-white">
                    <Bot size={22} />

                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-[#25D366]" />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-[#172B25]">
                      Jeeva AI
                    </h4>
                    <p className="mt-1 text-xs font-medium text-[#07875C]">
                      Online
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={resetChat}
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  className="rounded-full p-2 text-gray-400 transition hover:bg-[#F0F8F2] hover:text-[#075E54]"
                >
                  <RotateCcw size={17} />
                </button>
              </div>

              {/* Chat Body */}
              <div className="flex h-[370px] flex-col gap-4 overflow-y-auto bg-[#F5F9F6] p-5">
                <div className="mb-1 text-center">
                  <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-medium text-gray-400">
                    Today
                  </span>
                </div>

                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.sender === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                        message.sender === "user"
                          ? "rounded-br-sm bg-[#DDF5E5]"
                          : "rounded-bl-sm border border-[#EDF1ED] bg-white"
                      }`}
                    >
                      <div className="mb-1.5 flex items-center gap-1.5">
                        {message.sender === "bot" ? (
                          <Bot size={12} className="text-[#075E54]" />
                        ) : (
                          <User size={12} className="text-[#128C7E]" />
                        )}

                        <span className="text-xs font-bold text-[#527065]">
                          {message.sender === "bot" ? "Jeeva AI" : "You"}
                        </span>
                      </div>

                      <p className="text-[13px] leading-6 text-[#263B32]">
                        {message.text}
                      </p>

                      <div className="mt-1.5 flex items-center justify-end gap-1">
                        <span className="text-[10px] text-gray-400">
                          {message.time}
                        </span>

                        {message.sender === "user" && (
                          <CheckCheck
                            size={13}
                            className="text-[#128C7E]"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                <div ref={chatEndRef} />
              </div>

              {/* Quick Questions */}
              <div className="border-t border-[#EDF2EE] bg-white p-4 sm:p-5">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Try a question
                  </p>
                  <span className="text-xs font-medium text-[#128C7E]">
                    Choose below
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {quickQuestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => sendMessage(question)}
                      className={`rounded-full border px-3 py-2 text-xs font-medium transition-all duration-200 ${
                        selectedQuestion === question
                          ? "border-[#075E54] bg-[#075E54] text-white"
                          : "border-[#DCEAE0] bg-white text-[#52665D] hover:border-[#25D366] hover:bg-[#F0FAF3] hover:text-[#075E54]"
                      }`}
                    >
                      {question}
                    </button>
                  ))}
                </div>

                {/* Input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage(input);
                  }}
                  className="mt-5 flex items-center gap-2 rounded-full border border-[#E1EAE3] bg-[#F8FAF8] p-1.5 pl-4 transition focus-within:border-[#128C7E]"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your message..."
                    aria-label="Type your message"
                    className="min-w-0 flex-1 bg-transparent py-2 text-xs text-[#172B25] outline-none placeholder:text-gray-400"
                  />

                  <button
                    type="submit"
                    disabled={!input.trim()}
                    aria-label="Send message"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#075E54] text-white transition hover:bg-[#25D366] hover:text-[#075E54] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Send size={15} />
                  </button>
                </form>
              </div>
            </div>

            <p className="mt-4 text-center text-xs text-gray-400">
              Interactive website preview · Not a live WhatsApp connection
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Demo;