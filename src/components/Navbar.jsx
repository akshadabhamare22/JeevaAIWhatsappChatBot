
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Impact", href: "#stats" },
  { name: "Features", href: "#features" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "Demo", href: "#demo" },
  { name: "Pricing", href: "#pricing" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks
        .map((link) => document.querySelector(link.href))
        .filter(Boolean);

      let current = "#home";

      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) {
          current = `#${section.id}`;
        }
      });

      setActiveLink(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigation = (href) => {
    setActiveLink(href);
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-[0_4px_25px_rgba(0,0,0,0.06)]"
          : "bg-white border-b border-gray-100"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="h-[82px] flex items-center justify-between">

          {/* Company Logo */}
          <a
            href="#home"
            onClick={() => handleNavigation("#home")}
            className="flex items-center shrink-0"
          >
            <img
              src="/logo.png"
              alt="Softcrowd Technologies"
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-7">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => handleNavigation(link.href)}
                className={`relative py-2 text-[13px] font-semibold transition-colors duration-300 ${
                  activeLink === link.href
                    ? "text-[#07845B]"
                    : "text-gray-600 hover:text-[#07845B]"
                }`}
              >
                {link.name}

                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-[#25D366] rounded-full transition-all duration-300 ${
                    activeLink === link.href
                      ? "w-full"
                      : "w-0"
                  }`}
                />
              </a>
            ))}

          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <a
              href="#contact"
              onClick={() => handleNavigation("#contact")}
              className="group flex items-center gap-2 px-5 py-3 rounded-full bg-[#075E54] hover:bg-[#064B43] text-white text-[13px] font-bold shadow-lg shadow-green-900/15 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
            >
              Get Started

              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-[#F0F8F4] text-[#075E54] hover:bg-[#DFF5E8] transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X size={23} />
            ) : (
              <Menu size={23} />
            )}
          </button>

        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            menuOpen
              ? "max-h-[500px] opacity-100 pb-5"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-[#F7FBF8] rounded-2xl p-4 border border-green-100">

            <div className="flex flex-col gap-1">

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => handleNavigation(link.href)}
                  className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    activeLink === link.href
                      ? "bg-white text-[#07845B] shadow-sm"
                      : "text-gray-600 hover:bg-white hover:text-[#07845B]"
                  }`}
                >
                  {link.name}
                </a>
              ))}

            </div>

            <a
              href="#contact"
              onClick={() => handleNavigation("#contact")}
              className="mt-3 w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#075E54] text-white font-bold text-sm hover:bg-[#064B43] transition-colors"
            >
              Get Started
              <ArrowUpRight size={17} />
            </a>

          </div>
        </div>

      </nav>
    </header>
  );
};

export default Navbar;
