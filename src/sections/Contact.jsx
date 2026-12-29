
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
      title: "Call Us",
      value: "+91 98906 69143",
      link: "tel:+919890669143",
    },
    {
      icon: Mail,
      title: "Email Us",
      value: "softcrowdtech@gmail.com",
      link: "mailto:softcrowdtech@gmail.com",
    },
    {
      icon: MapPin,
      title: "Our Location",
      value: "Nashik, Maharashtra, India",
      link: null,
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#F5FAF7] px-5 py-24 sm:px-8 lg:px-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#25D366]/10 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#128C7E]/10 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#25D366]/30 bg-white px-4 py-2">
            <MessageCircle size={15} className="text-[#075E54]" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#075E54]">
              Let's Talk Business
            </span>
          </div>

          <h2 className="text-4xl font-black leading-tight tracking-tight text-[#172B25] sm:text-5xl lg:text-6xl">
            Ready to Automate?
            <span className="mt-2 block text-[#075E54]">
              Let's Get Started.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-500 sm:text-lg">
            Tell us about your business and requirements. Our team will help
            you find the right WhatsApp automation solution.
          </p>
        </div>

        {/* Contact layout */}
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">

          {/* Left contact information */}
          <div className="relative flex flex-col overflow-hidden rounded-[30px] bg-[#075E54] p-8 text-white sm:p-10">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/[0.06]" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#25D366]/10 blur-3xl" />

            <div className="relative">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#25D366]">
                Contact Information
              </span>

              <h3 className="mt-5 text-3xl font-black leading-tight sm:text-4xl">
                Let's Build
                <span className="block text-[#25D366]">
                  Something Smart.
                </span>
              </h3>

              <p className="mt-5 text-sm leading-7 text-white/70">
                Have questions about our WhatsApp AI chatbot? Get in touch
                with us. We're here to help your business communicate smarter.
              </p>

              <div className="mt-12 space-y-8">
                {contactDetails.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#25D366]">
                        <Icon size={21} />
                      </div>

                      <div className="min-w-0 pt-1">
                        <p className="text-xs font-semibold text-white/55">
                          {item.title}
                        </p>

                        {item.link ? (
                          <a
                            href={item.link}
                            className="mt-1 block break-all text-sm font-bold transition hover:text-[#25D366]"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-1 text-sm font-bold">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-auto pt-14">
                <a
                  href="https://wa.me/919890669143"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full bg-[#25D366] px-6 py-4 text-sm font-bold text-[#063D32] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
                >
                  <MessageCircle size={19} />
                  Chat on WhatsApp
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </div>

          {/* Right form */}
          <div className="rounded-[30px] border border-[#E0EBE3] bg-white p-7 shadow-[0_20px_60px_rgba(7,94,84,0.07)] sm:p-10">
            <div className="mb-8">
              <h3 className="text-2xl font-black text-[#172B25]">
                Get Started Today!
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Fill out the form and we'll connect with you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name and business */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-bold text-[#263B32]">
                    Your Name <span className="text-red-500">*</span>
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-[#DDE9E1] bg-[#FAFCFA] px-4 transition focus-within:border-[#128C7E]">
                    <User size={17} className="shrink-0 text-[#128C7E]" />

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                      className="w-full bg-transparent py-4 text-sm text-[#172B25] outline-none placeholder:text-gray-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-[#263B32]">
                    Business Name <span className="text-red-500">*</span>
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-[#DDE9E1] bg-[#FAFCFA] px-4 transition focus-within:border-[#128C7E]">
                    <Building2 size={17} className="shrink-0 text-[#128C7E]" />

                    <input
                      type="text"
                      name="business"
                      value={formData.business}
                      onChange={handleChange}
                      placeholder="Your business name"
                      required
                      className="w-full bg-transparent py-4 text-sm text-[#172B25] outline-none placeholder:text-gray-400"
                    />
                  </div>
                </div>
              </div>

              {/* Phone and email */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-bold text-[#263B32]">
                    Phone Number <span className="text-red-500">*</span>
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-[#DDE9E1] bg-[#FAFCFA] px-4 transition focus-within:border-[#128C7E]">
                    <Phone size={17} className="shrink-0 text-[#128C7E]" />

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      required
                      className="w-full bg-transparent py-4 text-sm text-[#172B25] outline-none placeholder:text-gray-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-[#263B32]">
                    Email Address
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-[#DDE9E1] bg-[#FAFCFA] px-4 transition focus-within:border-[#128C7E]">
                    <Mail size={17} className="shrink-0 text-[#128C7E]" />

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full bg-transparent py-4 text-sm text-[#172B25] outline-none placeholder:text-gray-400"
                    />
                  </div>
                </div>
              </div>

              {/* Requirements */}
              <div>
                <label className="mb-2 block text-xs font-bold text-[#263B32]">
                  Tell Us About Your Requirements
                </label>

                <textarea
                  name="requirements"
                  value={formData.requirements}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell us what kind of WhatsApp automation you need..."
                  className="w-full resize-none rounded-xl border border-[#DDE9E1] bg-[#FAFCFA] px-4 py-4 text-sm text-[#172B25] outline-none transition placeholder:text-gray-400 focus:border-[#128C7E]"
                />
              </div>

              {/* Error */}
              {error && (
                <p className="rounded-xl bg-red-50 px-4 py-3 text-xs font-semibold text-red-600">
                  {error}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#075E54] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#128C7E]"
              >
                Send Inquiry on WhatsApp
                <Send size={17} />
              </button>

              <p className="flex items-center justify-center gap-2 text-center text-[11px] leading-5 text-gray-400">
                <CheckCircle2 size={14} className="shrink-0 text-[#128C7E]" />
                Your details will be shared with us through WhatsApp.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
