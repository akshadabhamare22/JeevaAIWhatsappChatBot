
import {
  FileText,
  ArrowLeft,
  Mail,
  ExternalLink,
} from "lucide-react";

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: (
      <>
        <p>
          Welcome to Jeeva AI. By accessing or using Jeeva AI through
          WhatsApp or any associated communication channel, you agree
          to these Terms & Conditions.
        </p>
        <p>
          If you do not agree with these terms, please discontinue
          using the platform.
        </p>
      </>
    ),
  },
  {
    title: "2. About Jeeva AI",
    content: (
      <>
        <p>
          Jeeva AI is an AI-powered WhatsApp enquiry and counselling
          platform used by Softcrowd Technologies.
        </p>
        <p>
          The platform supports English, Hindi and Marathi to help
          users ask questions, receive information, submit enquiries
          and connect with authorised staff members.
        </p>
      </>
    ),
  },
  {
    title: "3. AI-Generated Responses",
    content: (
      <>
        <p>
          Jeeva AI uses artificial intelligence to understand messages
          and generate responses.
        </p>
        <ul>
          <li>
            AI responses are provided for general informational and
            enquiry-support purposes.
          </li>
          <li>
            Responses may occasionally be incomplete, inaccurate
            or outdated.
          </li>
          <li>
            AI-generated information should not be treated as a
            guaranteed decision, admission confirmation or official
            commitment.
          </li>
          <li>
            For important decisions, users should verify information
            with an authorised representative of Softcrowd Technologies.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "4. User Responsibilities",
    content: (
      <>
        <p>When using Jeeva AI, you agree to:</p>
        <ul>
          <li>Provide accurate information when submitting an enquiry.</li>
          <li>Use the platform only for lawful and genuine purposes.</li>
          <li>Not send abusive, threatening, misleading or unlawful content.</li>
          <li>
            Not attempt to disrupt, misuse or gain unauthorised access
            to the platform.
          </li>
          <li>Respect the privacy and rights of other individuals.</li>
          <li>
            Not share passwords, financial credentials or unnecessary
            sensitive personal information through the chatbot.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "5. WhatsApp Communication",
    content: (
      <>
        <p>
          Jeeva AI uses WhatsApp to communicate with users and respond
          to enquiries.
        </p>
        <p>
          By initiating a conversation, you understand that your messages
          and contact details may be processed to provide the requested
          service.
        </p>
        <p>
          WhatsApp communication is also subject to WhatsApp's own terms
          and privacy policies. Message delivery and availability may
          depend on WhatsApp and other third-party services.
        </p>
      </>
    ),
  },
  {
    title: "6. Privacy and Personal Information",
    content: (
      <>
        <p>
          Your use of Jeeva AI is also governed by our Privacy Policy,
          which explains how information may be collected, used and handled.
        </p>
        <p>
          Please review our{" "}
          <a
            href="/privacy-policy"
            className="font-medium text-[#075E54] underline underline-offset-4 hover:text-[#128C7E]"
          >
            Privacy Policy
          </a>{" "}
          before using the platform.
        </p>
      </>
    ),
  },
  {
    title: "7. Counselling and Educational Disclaimer",
    content: (
      <>
        <p>
          Jeeva AI may provide general educational, career guidance
          and enquiry-related information.
        </p>
        <p>
          The platform does not guarantee admission, employment,
          placement, examination results, scholarships or any
          particular outcome.
        </p>
        <p>
          AI-based guidance is not a substitute for professional advice
          or direct consultation with an appropriately qualified person
          when needed.
        </p>
        <p>
          Jeeva AI is not an emergency service. If you need urgent
          assistance, contact the appropriate emergency services
          or a qualified professional.
        </p>
      </>
    ),
  },
  {
    title: "8. Service Availability and Changes",
    content: (
      <>
        <p>
          We aim to keep Jeeva AI available and functioning properly.
          However, uninterrupted availability cannot be guaranteed.
        </p>
        <p>
          The platform may occasionally be unavailable due to maintenance,
          technical issues, network problems, WhatsApp service interruptions
          or other circumstances.
        </p>
        <p>
          Features, responses and services may be updated, modified
          or discontinued when necessary.
        </p>
      </>
    ),
  },
  {
    title: "9. Limitation of Liability",
    content: (
      <>
        <p>
          To the extent permitted by applicable law, Jeeva AI and its
          associated service providers shall not be responsible for
          losses arising from reliance on inaccurate AI-generated
          information, third-party service interruptions or misuse
          of the platform.
        </p>
        <p>
          Nothing in these terms excludes or limits any liability
          that cannot legally be excluded or limited under applicable law.
        </p>
      </>
    ),
  },
  {
    title: "10. Intellectual Property",
    content: (
      <>
        <p>
          The Jeeva AI name, platform design, branding, software and
          related materials are protected by applicable intellectual
          property laws.
        </p>
        <p>
          Users may not copy, reproduce, modify, distribute or
          commercially exploit platform materials without appropriate
          permission, except where permitted by law.
        </p>
      </>
    ),
  },
  {
    title: "11. Changes to These Terms",
    content: (
      <>
        <p>
          These Terms & Conditions may be revised from time to time
          to reflect changes in the platform, services or applicable
          requirements.
        </p>
        <p>
          Updated terms will be published on this page with a revised
          effective date. Continued use of the platform after changes
          take effect indicates acceptance of the updated terms,
          where permitted by law.
        </p>
      </>
    ),
  },
  {
    title: "12. Contact Information",
    content: (
      <>
        <p>
          For questions or concerns about these Terms & Conditions,
          contact:
        </p>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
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
              jeeva.voiceai@gmail.com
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
      </>
    ),
  },
];

export default function TermsConditions() {
  return (
    <main className="min-h-screen bg-white text-[#202B27]">

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">

          <a href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#075E54] text-white">
              <FileText size={19} />
            </div>

            <div>
              <span className="block text-lg font-bold tracking-tight text-[#172B25]">
                Jeeva AI
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-gray-400">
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

          {/* Sidebar Navigation */}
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
                    className="block rounded-md px-3 py-2.5 text-sm leading-5 text-gray-500 transition hover:bg-[#F3F8F5] hover:text-[#075E54]"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>

              <div className="mt-8 border-t border-gray-200 pt-6">
                <p className="text-sm leading-7 text-gray-500">
                  Have questions about our terms of service?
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

          {/* Terms Document */}
          <article className="min-w-0">

            {/* Page Heading */}
            <div className="mb-12 border-b border-gray-200 pb-10">

              <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#128C7E]">
                Legal / Terms of Service
              </p>

              <h1 className="text-4xl font-bold leading-tight tracking-tight text-[#172B25] sm:text-5xl">
                Terms & Conditions
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
                Please read these terms carefully to understand the
                conditions, responsibilities and guidelines governing
                your use of the Jeeva AI WhatsApp enquiry and counselling
                platform.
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
                These Terms & Conditions govern your use of{" "}
                <strong className="font-bold text-gray-900">
                  Jeeva AI
                </strong>
                , an AI-powered WhatsApp enquiry and counselling
                platform used by{" "}
                <strong className="font-bold text-gray-900">
                  Softcrowd Technologies
                </strong>
                . The platform supports communication in English,
                Hindi and Marathi.
              </p>
            </div>

            {/* All Terms Sections */}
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

                  <div className="space-y-4 text-sm leading-7 text-gray-500 sm:text-base [&_li]:relative [&_li]:pl-5 [&_li]:before:absolute [&_li]:before:left-1 [&_li]:before:text-[#128C7E] [&_li]:before:content-['•'] [&_ul]:my-4 [&_ul]:space-y-2.5 [&_strong]:font-bold [&_strong]:text-gray-900 [&_a]:font-bold [&_a]:text-[#075E54] [&_a]:underline [&_a]:underline-offset-4">
                    {section.content}
                  </div>
                </section>
              ))}
            </div>

            {/* Contact Section */}
            <div className="mt-12 border-t border-gray-200 pt-9">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

                <div>
                  <h3 className="text-xl font-bold tracking-tight text-[#172B25]">
                    Need more information?
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-gray-500 sm:text-base">
                    Contact our team if you have questions about
                    using Jeeva AI.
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
            className="text-sm font-bold text-gray-500 transition hover:text-[#075E54]"
          >
            Back to Home
          </a>

        </div>
      </footer>

    </main>
  );
}
