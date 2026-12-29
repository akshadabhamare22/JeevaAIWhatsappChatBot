import {
  FileText,
  MessageCircle,
  Bot,
  UserCheck,
  ShieldCheck,
  AlertCircle,
  Mail,
  ArrowLeft,
} from "lucide-react";

const sections = [
  {
    icon: FileText,
    title: "1. Acceptance of Terms",
    content: (
      <>
        <p>Welcome to Jeeva AI. By accessing or using Jeeva AI through WhatsApp or any associated communication channel, you agree to these Terms & Conditions.</p>
        <p>If you do not agree with these terms, please discontinue using the platform.</p>
      </>
    ),
  },
  {
    icon: MessageCircle,
    title: "2. About Jeeva AI",
    content: (
      <>
        <p>Jeeva AI is an AI-powered WhatsApp enquiry and counselling platform used by Pratham Foundation.</p>
        <p>The platform supports English, Hindi and Marathi to help users ask questions, receive information, submit enquiries and connect with authorised staff members.</p>
      </>
    ),
  },
  {
    icon: Bot,
    title: "3. AI-Generated Responses",
    content: (
      <>
        <p>Jeeva AI uses artificial intelligence to understand messages and generate responses.</p>
        <ul>
          <li>AI responses are provided for general informational and enquiry-support purposes.</li>
          <li>Responses may occasionally be incomplete, inaccurate or outdated.</li>
          <li>AI-generated information should not be treated as a guaranteed decision, admission confirmation or official commitment.</li>
          <li>For important decisions, users should verify information with an authorised representative of Pratham Foundation.</li>
        </ul>
      </>
    ),
  },
  {
    icon: UserCheck,
    title: "4. User Responsibilities",
    content: (
      <>
        <p>When using Jeeva AI, you agree to:</p>
        <ul>
          <li>Provide accurate information when submitting an enquiry.</li>
          <li>Use the platform only for lawful and genuine purposes.</li>
          <li>Not send abusive, threatening, misleading or unlawful content.</li>
          <li>Not attempt to disrupt, misuse or gain unauthorised access to the platform.</li>
          <li>Respect the privacy and rights of other individuals.</li>
          <li>Not share passwords, financial credentials or unnecessary sensitive personal information through the chatbot.</li>
        </ul>
      </>
    ),
  },
  {
    icon: MessageCircle,
    title: "5. WhatsApp Communication",
    content: (
      <>
        <p>Jeeva AI uses WhatsApp to communicate with users and respond to enquiries.</p>
        <p>By initiating a conversation, you understand that your messages and contact details may be processed to provide the requested service.</p>
        <p>WhatsApp communication is also subject to WhatsApp's own terms and privacy policies. Message delivery and availability may depend on WhatsApp and other third-party services.</p>
      </>
    ),
  },
  {
    icon: ShieldCheck,
    title: "6. Privacy and Personal Information",
    content: (
      <>
        <p>Your use of Jeeva AI is also governed by our Privacy Policy, which explains how information may be collected, used and handled.</p>
        <p>Please review the <a href="/privacy-policy" className="font-semibold text-[#075E54] underline hover:text-[#25D366]">Privacy Policy</a> before using the platform.</p>
      </>
    ),
  },
  {
    icon: AlertCircle,
    title: "7. Counselling and Educational Disclaimer",
    content: (
      <>
        <p>Jeeva AI may provide general educational, career guidance and enquiry-related information.</p>
        <p>The platform does not guarantee admission, employment, placement, examination results, scholarships or any particular outcome.</p>
        <p>AI-based guidance is not a substitute for professional advice or direct consultation with an appropriately qualified person when needed.</p>
        <p>Jeeva AI is not an emergency service. If you need urgent assistance, contact the appropriate emergency services or a qualified professional.</p>
      </>
    ),
  },
  {
    icon: ShieldCheck,
    title: "8. Service Availability and Changes",
    content: (
      <>
        <p>We aim to keep Jeeva AI available and functioning properly. However, uninterrupted availability cannot be guaranteed.</p>
        <p>The platform may occasionally be unavailable due to maintenance, technical issues, network problems, WhatsApp service interruptions or other circumstances.</p>
        <p>Features, responses and services may be updated, modified or discontinued when necessary.</p>
      </>
    ),
  },
  {
    icon: AlertCircle,
    title: "9. Limitation of Liability",
    content: (
      <>
        <p>To the extent permitted by applicable law, Jeeva AI and its associated service providers shall not be responsible for losses arising from reliance on inaccurate AI-generated information, third-party service interruptions or misuse of the platform.</p>
        <p>Nothing in these terms excludes or limits any liability that cannot legally be excluded or limited under applicable law.</p>
      </>
    ),
  },
  {
    icon: FileText,
    title: "10. Intellectual Property",
    content: (
      <>
        <p>The Jeeva AI name, platform design, branding, software and related materials are protected by applicable intellectual property laws.</p>
        <p>Users may not copy, reproduce, modify, distribute or commercially exploit platform materials without appropriate permission, except where permitted by law.</p>
      </>
    ),
  },
  {
    icon: FileText,
    title: "11. Changes to These Terms",
    content: (
      <>
        <p>These Terms & Conditions may be revised from time to time to reflect changes in the platform, services or applicable requirements.</p>
        <p>Updated terms will be published on this page with a revised effective date. Continued use of the platform after changes take effect indicates acceptance of the updated terms, where permitted by law.</p>
      </>
    ),
  },
  {
    icon: Mail,
    title: "12. Contact Information",
    content: (
      <>
        <p>For questions or concerns about these Terms & Conditions, contact:</p>
        <p><strong>Organisation:</strong> Pratham Foundation</p>
        <p><strong>Platform:</strong> Jeeva AI</p>
        <p><strong>Email:</strong> softcrowdtech@gmail.com</p>
        <p><strong>Phone:</strong> +91 98906 69143</p>
      </>
    ),
  },
];

export default function TermsConditions() {
  return (
    <main className="min-h-screen bg-[#F5FAF7] pb-20 pt-32 text-[#172B25]">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <a
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#075E54] transition hover:text-[#25D366]"
        >
          <ArrowLeft size={17} />
          Back to Home
        </a>

        <div className="mb-10 rounded-3xl bg-[#075E54] px-7 py-10 text-white sm:px-12 sm:py-14">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <FileText size={30} />
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#A8F0C3]">
            Jeeva AI
          </p>

          <h1 className="text-3xl font-bold sm:text-5xl">
            Terms & Conditions
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Please read these terms carefully before using the Jeeva AI
            WhatsApp enquiry and counselling platform.
          </p>

          <p className="mt-5 text-xs text-white/60">
            Effective date: 29 December 2026
          </p>
        </div>

        <div className="mb-8 rounded-2xl border border-[#DCEBE2] bg-white p-6">
          <p className="text-sm leading-7 text-[#52665D]">
            These Terms & Conditions govern your use of <strong>Jeeva AI</strong>,
            an AI-powered WhatsApp enquiry and counselling platform used by
            <strong> Pratham Foundation</strong>. The platform supports
            communication in English, Hindi and Marathi.
          </p>
        </div>

        <div className="space-y-5">
          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <section
                key={section.title}
                className="rounded-2xl border border-[#E2ECE6] bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F7EE] text-[#075E54]">
                    <Icon size={21} />
                  </div>

                  <h2 className="text-lg font-bold sm:text-xl">
                    {section.title}
                  </h2>
                </div>

                <div className="space-y-3 text-sm leading-7 text-[#5B6D64] [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2 [&_strong]:text-[#172B25]">
                  {section.content}
                </div>
              </section>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl bg-[#E8F7EE] p-6 text-center">
          <h3 className="text-lg font-bold">
            Need more information?
          </h3>

          <p className="mt-2 text-sm text-[#52665D]">
            Contact us if you have questions about using Jeeva AI.
          </p>

          <a
            href="mailto:softcrowdtech@gmail.com"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#075E54] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#128C7E]"
          >
            <Mail size={17} />
            Contact Us
          </a>
        </div>
      </div>
    </main>
  );
}