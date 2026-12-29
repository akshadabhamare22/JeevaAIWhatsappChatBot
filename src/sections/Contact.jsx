
import { useState } from "react";
import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Send,
  User,
  Building2,
  CheckCircle2,
} from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    business: "",
    phone: "",
    email: "",
    requirements: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    const message = `Hello Softcrowd Technologies!

I am interested in your WhatsApp AI Chatbot solution.

Name: ${formData.name}
Business Name: ${formData.business}
Phone: ${formData.phone}
Email: ${formData.email || "Not provided"}
Requirements: ${formData.requirements || "Not specified"}

Please contact me with more details.`;

    const whatsappURL = `https://wa.me/919890669143?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  const contactDetails = [
    {
      icon: Phone,
      title: "Phone",
      value: "+91 98906 69143",
      link: "tel:+919890669143",
    },
    {
      icon: Mail,
      title: "Email",
      value: "softcrowdtech@gmail.com",
      link: "mailto:softcrowdtech@gmail.com",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Nashik, Maharashtra, India",
      link: null,
    },
  ];

  const inputClass =
    "w-full bg-transparent py-3 text-sm text-[#172B25] outline-none placeholder:text-gray-400";

  const fieldClass =
    "mt-2 flex items-center gap-3 border-b border-[#DDE8E0] transition-colors duration-300 focus-within:border-[#128C7E]";

  return (
    <section
      id="contact"
      className="bg-white px-5 py-20 sm:px-8 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Centered Heading */}
        <div className="mb-16 flex flex-col items-center text-center">

          <div className="mb-5 flex items-center justify-center gap-2 text-[#128C7E]">
            <span className="h-[2px] w-8 bg-[#25D366]" />

            <span className="text-xs font-bold uppercase tracking-wider">
              Get in touch
            </span>

            <span className="h-[2px] w-8 bg-[#25D366]" />
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#172B25] sm:text-5xl">
            Let's make your
            <span className="block text-[#128C7E]">
              business smarter.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
            Have a project in mind? Tell us what you need.
            We'll help you find the right WhatsApp automation solution.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

          {/* Contact Information */}
          <div className="flex flex-col">
            <div>
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E9F8EF] text-[#128C7E]">
                  <MessageCircle size={19} />
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#172B25]">
                    Contact Information
                  </h3>

                  <p className="text-sm leading-7 text-gray-500">
                    We'd love to hear from you.
                  </p>
                </div>
              </div>

              <div className="space-y-0">
                {contactDetails.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-4 border-b border-[#EAF0EB] py-5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F3F8F4] text-[#128C7E]">
                        <Icon size={17} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-medium text-gray-400">
                          {item.title}
                        </p>

                        {item.link ? (
                          <a
                            href={item.link}
                            className="mt-1 block break-all text-sm font-bold text-[#263B32] transition hover:text-[#128C7E]"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-1 text-sm font-bold text-[#263B32]">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/919890669143"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex w-fit items-center gap-3 rounded-full bg-[#E9F8EF] px-5 py-3 text-sm font-bold text-[#075E54] transition-all duration-300 hover:bg-[#25D366]"
            >
              <MessageCircle size={18} />
              Chat with us
              <ArrowUpRight size={16} />
            </a>

            <div className="mt-auto hidden pt-14 lg:block">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-300">
                Engage. Convert. Grow.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="border-t border-[#E6EEE8] pt-8 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
            <div className="mb-9">
              <p className="text-xs font-bold uppercase tracking-wider text-[#128C7E]">
                Start a conversation
              </p>

              <h3 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#172B25] sm:text-4xl">
                Tell us about your project.
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500 sm:text-base">
                Fill in the details below and we'll get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-7">

              {/* Name & Business */}
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-bold text-[#263B32]">
                    Your Name <span className="text-[#128C7E]">*</span>
                  </label>

                  <div className={fieldClass}>
                    <User size={16} className="text-[#128C7E]" />

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#263B32]">
                    Business Name <span className="text-[#128C7E]">*</span>
                  </label>

                  <div className={fieldClass}>
                    <Building2 size={16} className="text-[#128C7E]" />

                    <input
                      type="text"
                      name="business"
                      value={formData.business}
                      onChange={handleChange}
                      placeholder="Your business name"
                      required
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* Phone & Email */}
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-bold text-[#263B32]">
                    Phone Number <span className="text-[#128C7E]">*</span>
                  </label>

                  <div className={fieldClass}>
                    <Phone size={16} className="text-[#128C7E]" />

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      required
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#263B32]">
                    Email Address
                  </label>

                  <div className={fieldClass}>
                    <Mail size={16} className="text-[#128C7E]" />

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              {/* Requirements */}
              <div>
                <label className="text-xs font-bold text-[#263B32]">
                  Your Requirements
                </label>

                <textarea
                  name="requirements"
                  value={formData.requirements}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your WhatsApp automation needs..."
                  className="mt-3 w-full resize-none border-b border-[#DDE8E0] bg-transparent py-3 text-sm leading-7 text-[#172B25] outline-none transition-colors placeholder:text-gray-400 focus:border-[#128C7E]"
                />
              </div>

              {/* Error */}
              {error && (
                <p className="text-xs font-bold text-red-600">
                  {error}
                </p>
              )}

              {/* Submit */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#075E54] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#128C7E]"
                >
                  Send Inquiry
                  <Send size={16} />
                </button>

                <p className="flex items-center gap-2 text-xs font-medium text-gray-400">
                  <CheckCircle2 size={15} className="shrink-0 text-[#128C7E]" />
                  Sent securely through WhatsApp
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
