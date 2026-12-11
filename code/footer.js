const isLocalFooterFile = window.location.protocol === "file:";
const footerHref = (page, hash = "") => {
  if (isLocalFooterFile) {
    return (page === "home" ? "index.html" : `${page}.html`) + hash;
  }
  return `/${page}${hash}`;
};

const footerHTML = `
<footer class="site-footer reveal active">
  <div class="footer-inner">
    <div class="footer-top">
      <div class="footer-brand">
        <a href="${footerHref("home")}" class="logo-mark footer-logo-link">
          <img src="assets/Mark_Black.png" alt="Binox Logo" class="footer-logo-img">
        </a>
        <p class="footer-tagline">Creative &amp; strategic agency in Porto. Two perspectives, one vision.</p>
      </div>
      <div class="footer-col">
        <h5>Sitemap</h5>
        <a href="${footerHref("work")}">Work</a>
        <a href="${footerHref("services")}">Services</a>
        <a href="${footerHref("about")}">About</a>
        <a href="${footerHref("home", "#contact")}">Contact</a>
      </div>
      <div class="footer-col">
        <h5>Agency</h5>
        <a href="mailto:geral@binoxagency.com">geral@binoxagency.com</a>
        <a href="${footerHref("home", "#contact")}">Porto, Portugal</a>
        <span class="footer-status"><span class="footer-dot"></span> Accepting work proposals</span>
      </div>
      <div class="footer-col">
        <h5>Socials</h5>
        <div class="footer-social-row">
          <a href="https://www.instagram.com/binox.agency/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram" class="footer-social-btn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </a>
        </div>
        <a href="${footerHref("home", "#contact")}" class="footer-cta-link">Start a project <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Binox. Two perspectives, one vision.</span>
      <span>Built by Binox</span>
    </div>
  </div>
</footer>
`;

const footerResponsiveCSS = `
  footer.site-footer {
    width: 100%;
    background: var(--bg, #FFFFFF);
    border-top: 1px solid var(--line, rgba(10,10,11,0.10));
    padding: 56px 0 28px !important;
  }
  footer.site-footer .footer-inner {
    width: 100%;
    max-width: none;
    padding: 0 48px;
  }
  footer.site-footer .footer-top {
    display: grid !important;
    grid-template-columns: 1.5fr 1fr 1fr 1fr;
    gap: 48px !important;
    align-items: start !important;
    padding-bottom: 44px !important;
    border-bottom: 1px solid var(--line, rgba(10,10,11,0.10));
  }
  footer.site-footer .footer-brand {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
  }
  footer.site-footer .footer-logo-link {
    display: block;
    position: relative;
    width: 108px;
    height: 36px;
    overflow: hidden;
    flex-shrink: 0;
  }
  footer.site-footer .footer-logo-img {
    position: absolute;
    top: 50%;
    left: -38px;
    width: 180px !important;
    height: 180px !important;
    max-width: none !important;
    max-height: none !important;
    transform: translateY(-48%);
    object-fit: contain;
    display: block;
  }
  footer.site-footer .footer-tagline {
    font-size: 14px;
    color: var(--muted, #6B6C70);
    line-height: 1.6;
    max-width: 300px;
  }
  footer.site-footer .footer-col h5 {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: var(--muted, #6B6C70);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 16px;
  }
  footer.site-footer .footer-col a {
    display: block;
    font-size: 14px;
    margin-bottom: 10px;
    color: var(--fg, #0A0A0B);
    transition: color 0.25s ease, transform 0.25s ease;
    word-break: break-word;
  }
  footer.site-footer .footer-col a:hover {
    color: var(--blue, #2F5CFF);
    transform: translateX(4px);
  }
  footer.site-footer .footer-status {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 6px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--muted, #6B6C70);
  }
  footer.site-footer .footer-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--blue, #2F5CFF);
    display: inline-block;
  }
  footer.site-footer .footer-social-row {
    display: flex;
    gap: 10px;
    margin-bottom: 18px;
  }
  footer.site-footer .footer-social-btn {
    display: flex !important;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    margin-bottom: 0 !important;
    border: 1px solid var(--line-strong, rgba(10,10,11,0.22));
    border-radius: 50%;
    color: var(--fg, #0A0A0B);
    transition: background 0.25s ease, border-color 0.25s ease, color 0.25s ease !important;
  }
  footer.site-footer .footer-social-btn:hover {
    background: var(--blue, #2F5CFF);
    border-color: var(--blue, #2F5CFF);
    color: #fff !important;
    transform: none !important;
  }
  footer.site-footer .footer-cta-link {
    display: inline-flex !important;
    align-items: center;
    gap: 6px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px !important;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--blue, #2F5CFF) !important;
    padding-bottom: 3px;
    border-bottom: 1px solid rgba(47, 92, 255, 0.35);
  }
  footer.site-footer .footer-cta-link:hover {
    border-color: var(--blue, #2F5CFF);
  }
  footer.site-footer .footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 22px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: var(--muted, #6B6C70);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    flex-wrap: wrap;
    gap: 12px;
  }

  @media (max-width: 1024px) {
    footer.site-footer .footer-inner {
      padding: 0 32px;
    }
    footer.site-footer .footer-top {
      grid-template-columns: repeat(2, 1fr);
      gap: 36px !important;
    }
  }

  @media (max-width: 768px) {
    footer.site-footer {
      padding: 40px 0 24px !important;
    }
    footer.site-footer .footer-inner {
      padding: 0 20px;
    }
    footer.site-footer .footer-top {
      grid-template-columns: repeat(2, 1fr);
      gap: 28px 20px !important;
      padding-bottom: 28px !important;
    }
    footer.site-footer .footer-brand {
      grid-column: 1 / -1;
    }
    footer.site-footer .footer-logo-link {
      width: 92px;
      height: 30px;
    }
    footer.site-footer .footer-logo-img {
      left: -32px;
      width: 150px !important;
      height: 150px !important;
      margin-left: 0;
    }
    footer.site-footer .footer-bottom {
      flex-direction: column !important;
      align-items: flex-start !important;
      gap: 6px !important;
      padding-top: 18px !important;
    }
  }
`;

document.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("binox-footer-responsive-css")) {
    const styleEl = document.createElement("style");
    styleEl.id = "binox-footer-responsive-css";
    styleEl.textContent = footerResponsiveCSS;
    document.head.appendChild(styleEl);
  }

  const placeholder = document.getElementById("footer-placeholder");
  if (placeholder) {
    placeholder.innerHTML = footerHTML;
  }
});
