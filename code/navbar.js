const isLocalFile = window.location.protocol === "file:";

// Clean the browser URL bar immediately so .html never shows on web servers / Netlify
if (!isLocalFile && window.history && window.history.replaceState) {
  const path = window.location.pathname;
  const search = window.location.search || "";
  const hash = window.location.hash || "";
  if (path === "/" || path.endsWith("/index.html")) {
    const cleanHome = path.replace(/\/index\.html$/, "") || "";
    window.history.replaceState(null, "", (cleanHome + "/home").replace(/\/+/g, "/") + search + hash);
  } else if (path.endsWith(".html")) {
    const cleanPath = path.slice(0, -5);
    window.history.replaceState(null, "", cleanPath + search + hash);
  }
}

const navHref = (page, hash = "") => {
  if (isLocalFile) {
    return (page === "home" ? "index.html" : `${page}.html`) + hash;
  }
  return `/${page}${hash}`;
};

const navbarHTML = `
<header id="site-header">
  <a href="${navHref("home")}" class="logo-mark" style="display: flex; align-items: center;">
    <img src="assets/logo.png" alt="Binox Logo" class="nav-logo-img" style="height: 52px; width: auto;">
  </a>
  <button class="mobile-nav-toggle" id="mobile-nav-toggle" aria-label="Toggle navigation menu" aria-expanded="false">
    <span class="bar"></span>
    <span class="bar"></span>
  </button>
  <nav id="site-nav">
    <ul>
      <li><a href="${navHref("home", "#top")}">Home</a></li>
      <li><a href="${navHref("work")}">Work</a></li>
      <li><a href="${navHref("services")}">Services</a></li>
      <li><a href="${navHref("about")}">About</a></li>
      <li><a href="${navHref("home", "#contact")}">Contact</a></li>
    </ul>
  </nav>
</header>
`;

const navbarResponsiveCSS = `
  .mobile-nav-toggle {
    display: none;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    border: 1px solid rgba(10, 10, 11, 0.16);
    background: rgba(255, 255, 255, 0.9);
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 5px;
    cursor: pointer;
    z-index: 102;
    padding: 0;
    transition: background 0.25s ease, border-color 0.25s ease;
  }
  .mobile-nav-toggle .bar {
    width: 18px;
    height: 1.5px;
    background: #0A0A0B;
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease;
    display: block;
  }
  header.nav-open .mobile-nav-toggle {
    background: #0A0A0B;
    border-color: #0A0A0B;
  }
  header.nav-open .mobile-nav-toggle .bar {
    background: #FFFFFF;
  }
  header.nav-open .mobile-nav-toggle .bar:nth-child(1) {
    transform: translateY(3.25px) rotate(45deg);
  }
  header.nav-open .mobile-nav-toggle .bar:nth-child(2) {
    transform: translateY(-3.25px) rotate(-45deg);
  }

  @media (max-width: 768px) {
    html, body {
      max-width: 100%;
      overflow-x: hidden;
    }
    header {
      padding: 14px 20px !important;
    }
    .nav-logo-img {
      height: 40px !important;
    }
    .mobile-nav-toggle {
      display: inline-flex;
    }
    header nav {
      position: fixed;
      top: 70px;
      left: 0;
      right: 0;
      background: rgba(255, 255, 255, 0.98);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(10, 10, 11, 0.12);
      padding: 12px 24px 28px;
      box-shadow: 0 20px 40px rgba(10, 10, 11, 0.08);
      opacity: 0;
      visibility: hidden;
      transform: translateY(-10px);
      pointer-events: none;
      transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1), transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.3s;
    }
    header.nav-open nav {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
      pointer-events: auto;
    }
    header nav ul {
      flex-direction: column !important;
      gap: 0 !important;
    }
    header nav ul li {
      border-bottom: 1px solid rgba(10, 10, 11, 0.08);
    }
    header nav ul li:last-child {
      border-bottom: none;
      padding-top: 16px;
    }
    header nav a {
      display: flex !important;
      align-items: center;
      justify-content: space-between;
      font-size: 14px !important;
      padding: 15px 0 !important;
      letter-spacing: 0.12em !important;
    }
    header nav a::after {
      display: none !important;
    }
    header nav ul li:last-child a {
      justify-content: center;
      background: #2F5CFF;
      color: #FFFFFF !important;
      border-radius: 100px;
      padding: 14px 24px !important;
      font-weight: 500;
    }
  }
`;

// Wait for the page to load, then inject the navbar
document.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("binox-navbar-responsive-css")) {
    const styleEl = document.createElement("style");
    styleEl.id = "binox-navbar-responsive-css";
    styleEl.textContent = navbarResponsiveCSS;
    document.head.appendChild(styleEl);
  }

  const placeholder = document.getElementById("navbar-placeholder");
  if (placeholder) {
    placeholder.innerHTML = navbarHTML;

    const header = document.getElementById("site-header");
    const toggleBtn = document.getElementById("mobile-nav-toggle");
    const navLinks = header ? header.querySelectorAll("nav a") : [];

    const closeMenu = () => {
      if (header) header.classList.remove("nav-open");
      if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
    };

    if (toggleBtn && header) {
      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = header.classList.toggle("nav-open");
        toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });

      navLinks.forEach((link) => {
        link.addEventListener("click", () => {
          closeMenu();
        });
      });

      document.addEventListener("click", (e) => {
        if (header.classList.contains("nav-open") && !header.contains(e.target)) {
          closeMenu();
        }
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
          closeMenu();
        }
      });
    }
  }

  // Rewrite any internal .html links on the page to clean URLs (/home, /work, etc.) when hosted on web/Netlify
  if (!isLocalFile) {
    const cleanInternalLinks = () => {
      document.querySelectorAll("a[href]").forEach((a) => {
        const rawHref = a.getAttribute("href");
        if (!rawHref || rawHref.startsWith("http") || rawHref.startsWith("mailto:") || rawHref.startsWith("#")) return;
        const updated = rawHref
          .replace(/^\/?index\.html/, "/home")
          .replace(/^\/?(work|services|blog|about|article)\.html/, "/$1");
        if (updated !== rawHref) {
          a.setAttribute("href", updated);
        }
      });
    };
    cleanInternalLinks();
    setTimeout(cleanInternalLinks, 100);
  }

  // Inject Small Blue Glow Cursor Ball Script
  if (!document.getElementById("binox-micro-interactions-js")) {
    const script = document.createElement("script");
    script.id = "binox-micro-interactions-js";
    script.src = "micro-interactions.js";
    document.body.appendChild(script);
  }
});
