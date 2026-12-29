import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

import LOGO_DROP from "../assets/water-drop.png";
import LOGO_TREE from "../assets/JeevaTree.png";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Impact", href: "#stats" },
  { name: "Features", href: "#features" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "Demo", href: "#demo" },
  { name: "Pricing", href: "#pricing" },
  { name: "Contact", href: "#contact" },
];

function WaterLogo({ tree }) {
  return (
    <div className={`logo-orb ${tree ? "show-tree" : ""}`}>
      <div className="logo-layer is-drop">
        <img src={LOGO_DROP} alt="JeevaAI Water Drop" />
      </div>

      <div className="logo-layer is-tree">
        <img src={LOGO_TREE} alt="JeevaAI Tree" />
      </div>
      <span className="logo-glow" />
    </div>
  );
}

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const [callLive, setCallLive] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Always start at the hero after a refresh
useEffect(() => {
  // Browser's automatic scroll restoration बंद करा
  window.history.scrollRestoration = "manual";

  // Refresh झाल्यावर URL मधील previous section hash काढा
  if (window.location.hash) {
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search
    );
  }

  // First section वर scroll करा
  requestAnimationFrame(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  });
}, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      navLinks.forEach(({ name, href }) => {
        const element = document.querySelector(href);
        if (!element) return;

        const top = element.getBoundingClientRect().top;
        if (top <= 150 && top >= -element.offsetHeight + 150) {
          setActiveLink(name);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleCallState = (event) => {
      setCallLive(Boolean(event.detail?.live));
    };

    window.addEventListener("jeeva-call-state", handleCallState);

    return () =>
      window.removeEventListener("jeeva-call-state", handleCallState);
  }, []);


  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav
        className={`navbar-main ${scrolled ? "navbar-scrolled" : ""}`}
      >
        <div className="navbar-container">
          {/* LOGO */}
          <a
            href="#home"
            className="logo"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            onFocus={() => setHover(true)}
            onBlur={() => setHover(false)}
          >
            <WaterLogo tree={hover || callLive} />
            <span className="brand-name">JeevaAI</span>
          </a>

          {/* DESKTOP LINKS */}
          <div className="desktop-nav">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActiveLink(link.name)}
                className={`nav-link ${
                  activeLink === link.name ? "active" : ""
                }`}
              >
                {link.name}
                <span className="nav-underline" />
              </a>
            ))}
          </div>

          {/* CTA */}
          <a href="#demo" className="nav-cta">
            <span>Get Started</span>
            <span className="cta-arrow">
              <ArrowUpRight size={17} />
            </span>
          </a>

          {/* MOBILE BUTTON */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span className={`menu-icon ${menuOpen ? "open" : ""}`}>
              {menuOpen ? <X size={25} /> : <Menu size={25} />}
            </span>
          </button>
        </div>

        {/* MOBILE MENU */}
        <div className={`mobile-menu ${menuOpen ? "mobile-open" : ""}`}>
          <div className="mobile-menu-inner">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                style={{ "--item-index": index }}
                className={`mobile-nav-link ${
                  activeLink === link.name ? "active" : ""
                }`}
                onClick={() => {
                  setActiveLink(link.name);
                  closeMenu();
                }}
              >
                <span>{link.name}</span>
                <ArrowUpRight size={17} />
              </a>
            ))}

            <a href="#demo" className="mobile-cta" onClick={closeMenu}>
              Get Started <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </nav>

      <style>{`
        .navbar-main {
          position: sticky;
          top: 0;
          z-index: 1000;
          width: 100%;
          background: rgba(255,255,255,0.96);
          border-bottom: 1px solid rgba(7,94,84,0.08);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          animation: navbarEnter 0.8s cubic-bezier(.2,.8,.2,1) both;
          transition: box-shadow .35s ease, background .35s ease;
        }

        .navbar-scrolled {
          background: rgba(255,255,255,0.94);
          box-shadow: 0 8px 35px rgba(0,0,0,0.07);
        }

        .navbar-container {
          max-width: 1280px;
          margin: auto;
          padding: 0 28px;
          min-height: 84px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          transition: min-height .35s ease;
        }

        .navbar-scrolled .navbar-container {
          min-height: 72px;
        }

        /* LOGO */

        .logo {
          display: flex;
          align-items: center;
          gap: 9px;
          text-decoration: none;
          flex-shrink: 0;
          position: relative;
        }

        .logo-orb {
          width: 48px;
          height: 48px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          border-radius: 50%;
          transition: transform .45s ease;
        }

        .logo:hover .logo-orb {
          transform: rotate(-8deg) scale(1.08);
        }

        .logo-layer {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: opacity .65s ease, transform .75s cubic-bezier(.2,.8,.2,1);
        }

        .logo-layer img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .is-drop {
          opacity: 1;
          transform: scale(1) rotate(0deg);
        }

        .is-tree {
          opacity: 0;
          transform: scale(.5) rotate(-35deg);
        }

        .logo:hover .is-drop,
        .logo:focus .is-drop,
        .logo-orb.show-tree .is-drop {
          opacity: 0;
          transform: scale(.5) rotate(35deg);
        }

        .logo:hover .is-tree,
        .logo:focus .is-tree,
        .logo-orb.show-tree .is-tree {
          opacity: 1;
          transform: scale(1) rotate(0deg);
        }

        .logo-glow {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 1px solid rgba(7,94,84,.2);
          opacity: 0;
          transform: scale(.75);
          pointer-events: none;
        }

        .logo:hover .logo-glow {
          animation: logoPulse .8s ease-out;
        }

        .brand-name {
          font-family: 'Elsie Swash Caps', cursive;
          font-size: 29px;
          font-weight: 900;
          color: #075E54;
          letter-spacing: -1px;
          white-space: nowrap;
          transition: letter-spacing .3s ease, transform .3s ease;
        }

        .logo:hover .brand-name {
          letter-spacing: 0;
          transform: translateY(-2px);
        }

        /* DESKTOP NAVIGATION */

        .desktop-nav {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: clamp(16px, 2vw, 30px);
        }

        .nav-link {
          position: relative;
          padding: 12px 0;
          color: #555f5d;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          transition: color .3s ease;
        }

        .nav-link:hover,
        .nav-link.active {
          color: #075E54;
        }

        .nav-underline {
          position: absolute;
          height: 2px;
          width: 0;
          bottom: 5px;
          left: 0;
          border-radius: 10px;
          background: #075E54;
          transition: width .35s cubic-bezier(.2,.8,.2,1);
        }

        .nav-link:hover .nav-underline,
        .nav-link.active .nav-underline {
          width: 100%;
        }

        /* CTA BUTTON */

        .nav-cta {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 11px 13px 11px 21px;
          border-radius: 50px;
          color: white;
          background: #075E54;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 5px 16px rgba(7,94,84,.17);
          transition: transform .3s ease, box-shadow .3s ease, background .3s ease;
          white-space: nowrap;
        }

        .nav-cta:hover {
          background: #064d45;
          transform: translateY(-4px);
          box-shadow: 0 12px 26px rgba(7,94,84,.25);
        }

        .cta-arrow {
          width: 29px;
          height: 29px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          color: #075E54;
          background: white;
          transition: transform .35s ease;
        }

        .nav-cta:hover .cta-arrow {
          transform: rotate(45deg);
        }

        /* MOBILE MENU BUTTON */

        .mobile-menu-btn {
          display: none;
          border: 0;
          background: #eff8f5;
          color: #075E54;
          width: 43px;
          height: 43px;
          border-radius: 50%;
          cursor: pointer;
          align-items: center;
          justify-content: center;
        }

        .menu-icon {
          display: flex;
          transition: transform .3s ease;
        }

        .menu-icon.open {
          transform: rotate(90deg);
        }

        /* MOBILE MENU */

        .mobile-menu {
          display: none;
          max-height: 0;
          overflow: hidden;
          opacity: 0;
          background: white;
          transition: max-height .5s ease, opacity .35s ease;
        }

        .mobile-menu.mobile-open {
          max-height: 600px;
          opacity: 1;
          border-top: 1px solid #edf2f0;
        }

        .mobile-menu-inner {
          padding: 15px 25px 25px;
          display: flex;
          flex-direction: column;
        }

        .mobile-nav-link {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 4px;
          border-bottom: 1px solid #f0f3f2;
          text-decoration: none;
          color: #4c5754;
          font-size: 15px;
          font-weight: 600;
          opacity: 0;
          transform: translateY(10px);
          transition: color .3s ease, opacity .4s ease, transform .4s ease;
          transition-delay: 0s;
        }

        .mobile-open .mobile-nav-link {
          opacity: 1;
          transform: translateY(0);
          transition-delay: calc(var(--item-index) * 45ms);
        }

        .mobile-nav-link.active,
        .mobile-nav-link:hover {
          color: #075E54;
        }

        .mobile-cta {
          margin-top: 20px;
          padding: 14px 20px;
          border-radius: 50px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          background: #075E54;
          color: white;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
        }

        /* ANIMATIONS */

        @keyframes navbarEnter {
          from {
            opacity: 0;
            transform: translateY(-25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes logoPulse {
          0% {
            opacity: .7;
            transform: scale(.75);
          }
          100% {
            opacity: 0;
            transform: scale(1.5);
          }
        }

        /* RESPONSIVE */

        @media (max-width: 1050px) {
          .desktop-nav {
            gap: 15px;
          }

          .nav-link {
            font-size: 13px;
          }

          .navbar-container {
            gap: 15px;
          }
        }

        @media (max-width: 850px) {
          .navbar-container {
            min-height: 72px;
            padding: 0 20px;
          }

          .desktop-nav,
          .nav-cta {
            display: none;
          }

          .mobile-menu-btn {
            display: flex;
          }

          .mobile-menu {
            display: block;
          }

          .brand-name {
            font-size: 26px;
          }
        }

        @media (max-width: 480px) {
          .navbar-container {
            padding: 0 16px;
          }

          .logo-orb {
            width: 42px;
            height: 42px;
          }

          .brand-name {
            font-size: 24px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .navbar-main,
          .navbar-main *,
          .navbar-main *::before,
          .navbar-main *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>
    </>
  );
}
