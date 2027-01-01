// import {
//   ShieldCheck,
//   MessageCircle,
//   Database,
//   LockKeyhole,
//   UserCheck,
//   Mail,
//   ArrowLeft,
// } from "lucide-react";

// const sections = [
//   {
//     icon: Database,
//     title: "1. Information We Collect",
//     content: (
//       <>
//         <p>Depending on how you interact with Jeeva AI, the following information may be collected:</p>
//         <ul>
//           <li>Name and contact details, such as your WhatsApp phone number.</li>
//           <li>Messages, questions and enquiry details that you send to Jeeva AI.</li>
//           <li>Language preferences, including English, Hindi and Marathi.</li>
//           <li>Information you voluntarily provide about your education, career interests or counselling enquiry.</li>
//           <li>Basic technical information required to operate and secure the platform.</li>
//         </ul>
//         <p>Please do not share passwords, financial details, government identification numbers or other highly sensitive information through the chatbot.</p>
//       </>
//     ),
//   },
//   {
//     icon: MessageCircle,
//     title: "2. WhatsApp Messages and Communication",
//     content: (
//       <>
//         <p>Jeeva AI uses WhatsApp to receive and respond to enquiries. When you contact the platform through WhatsApp, your messages and phone number may be processed to provide the requested service.</p>
//         <p>WhatsApp and its parent company Meta may process information according to their own privacy policies and terms. Your use of WhatsApp is also subject to WhatsApp's applicable terms and privacy policy.</p>
//       </>
//     ),
//   },
//   {
//     icon: ShieldCheck,
//     title: "3. How We Use Your Information",
//     content: (
//       <>
//         <p>Information may be used for the following purposes:</p>
//         <ul>
//           <li>Responding to enquiries and providing counselling-related information.</li>
//           <li>Understanding your questions and generating relevant AI-assisted responses.</li>
//           <li>Connecting you with an authorised staff member when human assistance is needed.</li>
//           <li>Managing enquiries, follow-ups and communication records.</li>
//           <li>Improving platform functionality, reliability and security.</li>
//           <li>Meeting applicable legal and regulatory requirements.</li>
//         </ul>
//       </>
//     ),
//   },
//   {
//     icon: LockKeyhole,
//     title: "4. AI Processing and Third-Party Services",
//     content: (
//       <>
//         <p>Jeeva AI uses artificial intelligence to understand messages and generate responses. Your messages may be processed by technology and service providers that support the platform, including AI, hosting and WhatsApp-related service providers.</p>
//         <p>These providers process information as needed to deliver their services.</p>
//         <p>AI-generated responses may not always be complete or accurate. Important educational, career or admission decisions should be verified with an authorised human representative or the relevant institution.</p>
//       </>
//     ),
//   },
//   {
//     icon: UserCheck,
//     title: "5. Human Staff Access",
//     content: (
//       <>
//         <p>Where necessary, authorised staff members of Softcrowd Technologies may review enquiry details and conversation history to respond to your questions, provide assistance or follow up on your request.</p>
//         <p>Access to enquiry information should be limited to authorised personnel who need it for their work.</p>
//       </>
//     ),
//   },
//   {
//     icon: Database,
//     title: "6. Data Storage and Retention",
//     content: (
//       <>
//         <p>Information may be stored in the systems used to operate Jeeva AI and manage enquiries.</p>
//         <p>Information is kept only as long as needed for the purposes in this policy, or as required by law. You can ask us to delete your enquiry details and conversation history by emailing jeeva.voiceai@gmail.com from any email address and mentioning your WhatsApp number. We may verify that the number is yours. To stop receiving messages from us, email the same address.</p>
//       </>
//     ),
//   },
//   {
//     icon: LockKeyhole,
//     title: "7. Data Security",
//     content: (
//       <>
//         <p>We use technical and organisational measures intended to protect personal information against unauthorised access, disclosure, alteration or loss.</p>
//         <p>No online platform or electronic transmission method can be guaranteed to be completely secure.</p>
//       </>
//     ),
//   },
//   {
//     icon: UserCheck,
//     title: "8. Your Privacy Rights",
//     content: (
//       <>
//         <p>Subject to applicable law, you may request to:</p>
//         <ul>
//           <li>Know what personal information is held about you.</li>
//           <li>Correct inaccurate personal information.</li>
//           <li>Request deletion of information where applicable.</li>
//           <li>Withdraw consent or object to certain processing where applicable.</li>
//           <li>Raise a privacy-related concern or complaint.</li>
//         </ul>
//         <p>Requests can be submitted using the contact details below. We may need to verify your identity before processing a request.</p>
//       </>
//     ),
//   },
//   {
//     icon: ShieldCheck,
//     title: "9. Children and Young Users",
//     content: (
//       <>
//         <p>Jeeva AI may be used for educational and career-related enquiries. If you are under the age of 18, please use the service with the involvement or guidance of a parent or legal guardian where required by applicable law.</p>
//         <p>Parents or legal guardians who have concerns about a minor's information may contact the organisation using the details below.</p>
//       </>
//     ),
//   },
//   {
//     icon: Mail,
//     title: "10. Contact and Policy Updates",
//     content: (
//       <>
//         <p>For privacy questions, data requests or complaints, contact:</p>
//         <p><strong>Organisation:</strong> Softcrowd Technologies</p>
//         <p><strong>Platform:</strong> Jeeva AI</p>
//         <p><strong>Email:</strong> jeeva.voiceai@gmail.com</p>
//         <p><strong>Phone:</strong> +91 8007770031</p>
//         <p>This Privacy Policy may be updated from time to time. Any revised version will be published on this page with an updated effective date.</p>
//       </>
//     ),
//   },
// ];

// export default function PrivacyPolicy() {
//   return (
//     <main className="min-h-screen bg-[#F5FAF7] pb-20 pt-32 text-[#172B25]">
//       <div className="mx-auto max-w-5xl px-5 sm:px-8">
//         <a
//           href="/"
//           className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#075E54] transition hover:text-[#25D366]"
//         >
//           <ArrowLeft size={17} />
//           Back to Home
//         </a>

//         <div className="mb-10 rounded-3xl bg-[#075E54] px-7 py-10 text-white sm:px-12 sm:py-14">
//           <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
//             <ShieldCheck size={30} />
//           </div>
//           <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#A8F0C3]">
//             Jeeva AI
//           </p>
//           <h1 className="text-3xl font-bold sm:text-5xl">Privacy Policy</h1>
//           <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
//             This policy explains how Jeeva AI handles information when you
//             use our WhatsApp enquiry and counselling platform.
//           </p>
//           <p className="mt-5 text-xs text-white/60">
//             Effective date: 29 December 2026
//           </p>
//         </div>

//         <div className="mb-8 rounded-2xl border border-[#DCEBE2] bg-white p-6">
//           <p className="text-sm leading-7 text-[#52665D]">
//             Jeeva AI is an AI-powered WhatsApp enquiry and counselling
//             platform used by <strong>Softcrowd Technologies</strong>. It supports
//             communication in English, Hindi and Marathi. This policy applies
//             to information processed through the platform and its related
//             communication channels.
//           </p>
//         </div>

//         <div className="space-y-5">
//           {sections.map((section) => {
//             const Icon = section.icon;

//             return (
//               <section
//                 key={section.title}
//                 className="rounded-2xl border border-[#E2ECE6] bg-white p-6 shadow-sm sm:p-8"
//               >
//                 <div className="mb-5 flex items-center gap-3">
//                   <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F7EE] text-[#075E54]">
//                     <Icon size={21} />
//                   </div>
//                   <h2 className="text-lg font-bold sm:text-xl">
//                     {section.title}
//                   </h2>
//                 </div>

//                 <div className="space-y-3 text-sm leading-7 text-[#5B6D64] [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2 [&_strong]:text-[#172B25]">
//                   {section.content}
//                 </div>
//               </section>
//             );
//           })}
//         </div>

//         <div className="mt-10 rounded-2xl bg-[#E8F7EE] p-6 text-center">
//           <h3 className="text-lg font-bold">Have a privacy question?</h3>
//           <p className="mt-2 text-sm text-[#52665D]">
//             Contact the Jeeva AI team for privacy-related assistance.
//           </p>
//           <a
//             href="mailto:jeeva.voiceai@gmail.com"
//             className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#075E54] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#128C7E]"
//           >
//             <Mail size={17} />
//             Contact Us
//           </a>
//         </div>
//       </div>
//     </main>
//   );
// }

import {
  ShieldCheck,
  ArrowLeft,
  Mail,
  ExternalLink,
} from "lucide-react";

const sections = [
  {
    title: "1. Information We Collect",
    content: (
      <>
        <p>
          Depending on how you interact with Jeeva AI, the following
          information may be collected:
        </p>
        <ul>
          <li>Name and contact details, such as your WhatsApp phone number.</li>
          <li>Messages, questions and enquiry details that you send to Jeeva AI.</li>
          <li>Language preferences, including English, Hindi and Marathi.</li>
          <li>
            Information you voluntarily provide about your education,
            career interests or counselling enquiry.
          </li>
          <li>
            Basic technical information required to operate and secure
            the platform.
          </li>
        </ul>
        <p>
          Please do not share passwords, financial details, government
          identification numbers or other highly sensitive information
          through the chatbot.
        </p>
      </>
    ),
  },
  {
    title: "2. WhatsApp Messages and Communication",
    content: (
      <>
        <p>
          Jeeva AI uses WhatsApp to receive and respond to enquiries.
          When you contact the platform through WhatsApp, your messages
          and phone number may be processed to provide the requested service.
        </p>
        <p>
          WhatsApp and its parent company Meta may process information
          according to their own privacy policies and terms. Your use
          of WhatsApp is also subject to WhatsApp's applicable terms
          and privacy policy.
        </p>
      </>
    ),
  },
  {
    title: "3. How We Use Your Information",
    content: (
      <>
        <p>Information may be used for the following purposes:</p>
        <ul>
          <li>Responding to enquiries and providing counselling-related information.</li>
          <li>Understanding your questions and generating relevant AI-assisted responses.</li>
          <li>Connecting you with an authorised staff member when human assistance is needed.</li>
          <li>Managing enquiries, follow-ups and communication records.</li>
          <li>Improving platform functionality, reliability and security.</li>
          <li>Meeting applicable legal and regulatory requirements.</li>
        </ul>
      </>
    ),
  },
  {
    title: "4. AI Processing and Third-Party Services",
    content: (
      <>
        <p>
          Jeeva AI uses artificial intelligence to understand messages
          and generate responses. Your messages may be processed by
          technology and service providers that support the platform,
          including AI, hosting and WhatsApp-related service providers.
        </p>
        <p>
          These providers process information as needed to deliver
          their services.
        </p>
        <p>
          AI-generated responses may not always be complete or accurate.
          Important educational, career or admission decisions should
          be verified with an authorised human representative or the
          relevant institution.
        </p>
      </>
    ),
  },
  {
    title: "5. Human Staff Access",
    content: (
      <>
        <p>
          Where necessary, authorised staff members of Softcrowd Technologies
          may review enquiry details and conversation history to respond
          to your questions, provide assistance or follow up on your request.
        </p>
        <p>
          Access to enquiry information should be limited to authorised
          personnel who need it for their work.
        </p>
      </>
    ),
  },
  {
    title: "6. Data Storage and Retention",
    content: (
      <>
        <p>
          Information may be stored in the systems used to operate
          Jeeva AI and manage enquiries.
        </p>
        <p>
          Information is kept only as long as needed for the purposes
          in this policy, or as required by law.
        </p>
        <p>
          You can ask us to delete your enquiry details and conversation
          history by emailing{" "}
          <a href="mailto:jeeva.voiceai@gmail.com">
            support@jeeva.voiceai
          </a>{" "}
          from any email address and mentioning your WhatsApp number.
          We may verify that the number is yours. To stop receiving
          messages from us, email the same address.
        </p>
      </>
    ),
  },
  {
    title: "7. Data Security",
    content: (
      <>
        <p>
          We use technical and organisational measures intended to
          protect personal information against unauthorised access,
          disclosure, alteration or loss.
        </p>
        <p>
          No online platform or electronic transmission method can
          be guaranteed to be completely secure.
        </p>
      </>
    ),
  },
  {
    title: "8. Your Privacy Rights",
    content: (
      <>
        <p>Subject to applicable law, you may request to:</p>
        <ul>
          <li>Know what personal information is held about you.</li>
          <li>Correct inaccurate personal information.</li>
          <li>Request deletion of information where applicable.</li>
          <li>Withdraw consent or object to certain processing where applicable.</li>
          <li>Raise a privacy-related concern or complaint.</li>
        </ul>
        <p>
          Requests can be submitted using the contact details below.
          We may need to verify your identity before processing a request.
        </p>
      </>
    ),
  },
  {
    title: "9. Children and Young Users",
    content: (
      <>
        <p>
          Jeeva AI may be used for educational and career-related enquiries.
          If you are under the age of 18, please use the service with
          the involvement or guidance of a parent or legal guardian
          where required by applicable law.
        </p>
        <p>
          Parents or legal guardians who have concerns about a minor's
          information may contact the organisation using the details below.
        </p>
      </>
    ),
  },
  {
    title: "10. Contact and Policy Updates",
    content: (
      <>
        <p>
          For privacy questions, data requests or complaints, contact:
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Organisation
            </span>
            <p className="mt-1 text-sm font-bold text-gray-900">
              Softcrowd Technologies
            </p>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Platform
            </span>
            <p className="mt-1 text-sm font-bold text-gray-900">
              Jeeva AI
            </p>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Email
            </span>
            <a
              href="mailto:jeeva.voiceai@gmail.com"
              className="mt-1 block text-sm font-bold text-[#075E54] hover:underline"
            >
              contact@jeeva.voiceai
            </a>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Phone
            </span>
            <p className="mt-1 text-sm font-bold text-gray-900">
              +91 8007770031
            </p>
          </div>
        </div>

        <p className="mt-6">
          This Privacy Policy may be updated from time to time. Any
          revised version will be published on this page with an
          updated effective date.
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-white text-[#202B27]">

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">

          <a href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#075E54] text-white">
              <ShieldCheck size={20} />
            </div>

            <div>
              <span className="block text-lg font-bold tracking-tight text-[#172B25]">
                Jeeva AI
              </span>

              <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                By Softcrowd Technologies
              </span>
            </div>
          </a>

          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-gray-600 transition hover:text-[#075E54]"
          >
            <ArrowLeft size={16} />
            <span>Back to website</span>
          </a>

        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-14 sm:px-8 sm:pt-20">

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[250px_minmax(0,760px)] lg:justify-between lg:gap-20">

          {/* Left Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-28">

              <p className="mb-5 text-xs font-bold uppercase tracking-wider text-gray-400">
                Legal Information
              </p>

              <nav className="space-y-1">
                {sections.map((section, index) => (
                  <a
                    key={section.title}
                    href={`#section-${index + 1}`}
                    className="block rounded-md px-3 py-2.5 text-sm text-gray-500 transition hover:bg-[#F3F8F5] hover:text-[#075E54]"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>

              <div className="mt-8 border-t border-gray-200 pt-6">
                <p className="text-sm leading-7 text-gray-500">
                  Questions about your personal information?
                </p>

                <a
                  href="mailto:jeeva.voiceai@gmail.com"
                  className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-[#075E54] hover:underline"
                >
                  Contact support
                  <ExternalLink size={13} />
                </a>
              </div>

            </div>
          </aside>

          {/* Policy Document */}
          <article className="min-w-0">

            {/* Page Heading */}
            <div className="mb-12 border-b border-gray-200 pb-10">

              <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#128C7E]">
                Legal / Privacy
              </p>

              <h1 className="text-4xl font-bold leading-tight tracking-tight text-[#172B25] sm:text-5xl">
                Privacy Policy
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
                Your privacy matters to us. Learn how Jeeva AI collects,
                uses, processes and protects your information when you
                interact with our WhatsApp enquiry and counselling platform.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-gray-400">
                <span>
                  Effective Date:{" "}
                  <strong className="font-bold text-gray-600">
                    29 December 2026
                  </strong>
                </span>

                <span>
                  Organisation:{" "}
                  <strong className="font-bold text-gray-600">
                    Softcrowd Technologies
                  </strong>
                </span>
              </div>

            </div>

            {/* Introduction */}
            <div className="mb-12 border-l-[3px] border-[#128C7E] bg-[#F7FAF8] px-6 py-5">
              <p className="text-sm leading-7 text-gray-600 sm:text-base">
                Jeeva AI is an AI-powered WhatsApp enquiry and counselling
                platform used by{" "}
                <strong className="font-bold text-gray-900">
                  Softcrowd Technologies
                </strong>
                . It supports communication in English, Hindi and Marathi.
                This policy applies to information processed through the
                platform and its related communication channels.
              </p>
            </div>

            {/* Policy Sections */}
            <div className="divide-y divide-gray-200">
              {sections.map((section, index) => (
                <section
                  id={`section-${index + 1}`}
                  key={section.title}
                  className="scroll-mt-28 py-9 first:pt-0"
                >
                  <h2 className="mb-5 text-xl font-bold tracking-tight text-[#172B25]">
                    {section.title}
                  </h2>

                  <div className="space-y-4 text-sm leading-7 text-gray-500 sm:text-base [&_li]:relative [&_li]:pl-5 [&_li]:before:absolute [&_li]:before:left-1 [&_li]:before:text-[#128C7E] [&_li]:before:content-['•'] [&_ul]:my-4 [&_ul]:space-y-2.5 [&_a]:font-bold [&_a]:text-[#075E54] [&_a]:underline [&_a]:underline-offset-4">
                    {section.content}
                  </div>
                </section>
              ))}
            </div>

            {/* Contact Footer */}
            <div className="mt-12 border-t border-gray-200 pt-9">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

                <div>
                  <h3 className="text-xl font-bold text-[#172B25]">
                    Need help with your privacy?
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-gray-500">
                    Our team is available to assist with privacy-related
                    questions and requests.
                  </p>
                </div>

                <a
                  href="mailto:jeeva.voiceai@gmail.com"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#075E54] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#064C44]"
                >
                  <Mail size={16} />
                  Contact Us
                </a>

              </div>
            </div>

          </article>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-[#FAFBFA]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-7 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © 2026 Jeeva AI. Powered by Softcrowd Technologies.
          </p>

          <a
            href="/"
            className="font-bold text-gray-500 transition hover:text-[#075E54]"
          >
            Back to Home
          </a>
        </div>
      </footer>

    </main>
  );
}
