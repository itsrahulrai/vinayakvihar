/* ==========================================================================
   Vinayak Vihar — Antra Layout Mount (Header, Sidebar, Footer, Enquiry Modal)
   ========================================================================== */

(function () {
  const DATA = window.VV_DATA;
  const currentFile = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  function isCurrent(href) {
    const clean = href.split("?")[0].toLowerCase();
    if (clean === currentFile) return true;
    if (currentFile === "service-details.html" && clean === "we-build.html") return true;
    if (currentFile === "project-details.html" && clean === "our-work.html") return true;
    return false;
  }

  function renderHeader() {
    const mount = document.getElementById("vv-header-mount");
    if (!mount) return;

    mount.innerHTML = `
      <header class="header sticky-active">
        <div class="vv-top-bar">
          <div class="container">
            <div class="vv-top-bar-inner">
              <div class="vv-top-left">
                <span class="vv-top-city"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${DATA.company.city}</span>
                <span class="vv-top-tag">${DATA.company.tagline}</span>
                <span class="vv-top-pillars">${DATA.company.pillars.join(" &bull; ")}</span>
              </div>
              <div class="vv-top-right">
                <span><i class="fa-regular fa-clock" aria-hidden="true"></i> ${DATA.company.hours}</span>
                <span class="vv-top-sep" aria-hidden="true">|</span>
                <a href="mailto:${DATA.company.email}"><i class="fa-regular fa-envelope" aria-hidden="true"></i> ${DATA.company.email}</a>
                <a href="https://wa.me/${DATA.company.whatsappNumber}" target="_blank" rel="noopener" class="vv-top-wa"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
        <div class="primary-header">
          <div class="container">
            <div class="primary-header-inner">
              <div class="header-left-wrap">
                <div class="header-logo d-lg-block">
                  <a href="index.html" class="vv-logo-lockup">
                    <span class="vv-logo-mark" aria-hidden="true">
                      <svg width="42" height="42" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="1" y="1" width="34" height="34" rx="4" stroke="#CAA05C" stroke-width="1.5"/>
                        <path d="M9 11L15 25L18 18L21 25L27 11" stroke="#CAA05C" stroke-width="2.2" stroke-linecap="square" stroke-linejoin="miter"/>
                      </svg>
                    </span>
                    <span class="vv-logo-text">
                      <span class="vv-logo-name">VINAYAK VIHAR</span>
                      <span class="vv-logo-sub">Construction &amp; Developer's</span>
                    </span>
                  </a>
                </div>
                <div class="header-menu-wrap">
                  <div class="mobile-menu-items">
                    <ul>
                      <li class="${isCurrent("index.html") ? "active" : ""}"><a href="index.html" ${isCurrent("index.html") ? 'aria-current="page"' : ""}>Home</a></li>
                      <li class="menu-item-has-children vv-mega-parent ${isCurrent("we-build.html") ? "active" : ""}">
                        <a href="we-build.html" ${isCurrent("we-build.html") ? 'aria-current="page"' : ""}>We Build</a>
                        <ul class="vv-mega-menu">
                          <li class="vv-mega-head">
                            <a href="we-build.html">
                              <span class="vv-mega-title"><i class="fa-solid fa-layer-group" aria-hidden="true"></i> All Services Overview</span>
                              <span class="vv-mega-sub">Explore all 7 construction &amp; planning divisions</span>
                            </a>
                          </li>
                          <li><a href="service-details.html?service=residential"><span class="vv-mega-ico"><i class="fa-solid fa-house" aria-hidden="true"></i></span><span><strong>Residential Buildings</strong><small>Houses, Villas &amp; Apartments</small></span></a></li>
                          <li><a href="service-details.html?service=commercial"><span class="vv-mega-ico"><i class="fa-solid fa-building" aria-hidden="true"></i></span><span><strong>Commercial Buildings</strong><small>Shops, Offices &amp; Showrooms</small></span></a></li>
                          <li><a href="service-details.html?service=government"><span class="vv-mega-ico"><i class="fa-solid fa-landmark" aria-hidden="true"></i></span><span><strong>Govt. &amp; Institutional</strong><small>Public &amp; Campus Civil Works</small></span></a></li>
                          <li><a href="service-details.html?service=interior"><span class="vv-mega-ico"><i class="fa-solid fa-couch" aria-hidden="true"></i></span><span><strong>Interior Work</strong><small>Space Planning &amp; Finishing</small></span></a></li>
                          <li><a href="service-details.html?service=exterior"><span class="vv-mega-ico"><i class="fa-solid fa-city" aria-hidden="true"></i></span><span><strong>Exterior Work</strong><small>Facades, Elevation &amp; Boundary</small></span></a></li>
                          <li><a href="service-details.html?service=planning"><span class="vv-mega-ico"><i class="fa-solid fa-compass-drafting" aria-hidden="true"></i></span><span><strong>Planning &amp; Estimation</strong><small>Drawings, BOQ &amp; Costing</small></span></a></li>
                          <li><a href="service-details.html?service=materials"><span class="vv-mega-ico"><i class="fa-solid fa-cubes" aria-hidden="true"></i></span><span><strong>Material Supply</strong><small>Cement, Steel &amp; Aggregates</small></span></a></li>
                          <li class="vv-mega-cta"><a href="contact.html" data-vv-enquire="Site Visit / Free Estimate"><span class="vv-mega-ico"><i class="fa-solid fa-calendar-check" aria-hidden="true"></i></span><span><strong>Request Site Visit &rarr;</strong><small>Book Consultation &amp; Estimate</small></span></a></li>
                        </ul>
                      </li>
                      <li class="${isCurrent("our-work.html") ? "active" : ""}"><a href="our-work.html" ${isCurrent("our-work.html") ? 'aria-current="page"' : ""}>Our Work</a></li>
                      <li class="${isCurrent("land-for-sale.html") ? "active" : ""}"><a href="land-for-sale.html" ${isCurrent("land-for-sale.html") ? 'aria-current="page"' : ""}>Land for Sale</a></li>
                      <li class="${isCurrent("farmland.html") ? "active" : ""}"><a href="farmland.html" ${isCurrent("farmland.html") ? 'aria-current="page"' : ""}>Farmland</a></li>
                      <li class="${isCurrent("farmhouse.html") ? "active" : ""}"><a href="farmhouse.html" ${isCurrent("farmhouse.html") ? 'aria-current="page"' : ""}>Farmhouse</a></li>
                      <li class="menu-item-has-children ${isCurrent("about.html") || isCurrent("registration.html") || isCurrent("gallery.html") || isCurrent("faq.html") ? "active" : ""}">
                        <a href="about.html">Company</a>
                        <ul class="vv-sub-menu">
                          <li><a href="about.html">About Us</a></li>
                          <li><a href="registration.html">Registration &amp; RERA</a></li>
                          <li><a href="gallery.html">Site Gallery</a></li>
                          <li><a href="faq.html">FAQ &amp; Insights</a></li>
                          <li><a href="privacy-terms.html">Privacy &amp; Terms</a></li>
                        </ul>
                      </li>
                      <li class="${isCurrent("contact.html") ? "active" : ""}"><a href="contact.html" ${isCurrent("contact.html") ? 'aria-current="page"' : ""}>Contact</a></li>
                    </ul>
                  </div>
                </div>
              </div>

              <div class="header-right-wrap">
                <a href="${DATA.company.phoneHref}" class="header-contact">
                  <span class="icon"><i class="fa-regular fa-phone"></i></span>
                  <span class="content">
                    <span class="call-text">Direct Line</span>
                    <span class="call-number">${DATA.company.phoneDisplay}</span>
                  </span>
                </a>
                <div class="header-btn-wrap">
                  <a href="contact.html" class="tl-primary-btn header-btn">Get in Touch &rarr;</a>
                </div>
                <div class="header-right d-xl-none">
                  <div class="header-right-item">
                    <a href="javascript:void(0)" class="mobile-side-menu-toggle" aria-label="Open mobile menu">
                      <i class="fa-sharp fa-solid fa-bars text-white fs-4"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div class="mobile-side-menu">
        <div class="side-menu-content">
          <div class="side-menu-head">
            <a href="index.html" class="vv-logo-lockup is-dark">
              <span class="vv-logo-mark">VV</span>
              <span class="vv-logo-text">
                <span class="vv-logo-name">VINAYAK VIHAR</span>
                <span class="vv-logo-sub">Bhagalpur, Bihar</span>
              </span>
            </a>
            <button class="mobile-side-menu-close" aria-label="Close mobile menu"><i class="fa-regular fa-xmark"></i></button>
          </div>
          <div class="side-menu-wrap"></div>
          <div class="side-menu-contact">
            <div class="side-menu-header"><h3>Contact Us</h3></div>
            <ul class="side-menu-list">
              <li><i class="fas fa-map-marker-alt"></i><p>${DATA.company.city}</p></li>
              <li><i class="fas fa-phone"></i><a href="${DATA.company.phoneHref}">${DATA.company.phoneDisplay}</a></li>
              <li><i class="fas fa-envelope-open-text"></i><a href="mailto:${DATA.company.email}">${DATA.company.email}</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="mobile-side-menu-overlay"></div>
    `;
  }

  function renderFooter() {
    const mount = document.getElementById("vv-footer-mount");
    if (!mount) return;

    mount.innerHTML = `
      <footer class="footer-section overflow-hidden">
        <div class="footer-bg" data-background="assets/img/bg-img/footer-bg.png"></div>
        <div class="footer-shade"></div>
        <div class="container container-2">
          <div class="row footer-wrap">
            <div class="col-lg-3 col-md-6">
              <div class="footer-widget">
                <div class="widget-header">
                  <div class="footer-logo">
                    <a href="index.html" class="vv-logo-lockup">
                      <span class="vv-logo-mark">VV</span>
                      <span class="vv-logo-text">
                        <span class="vv-logo-name">VINAYAK VIHAR</span>
                        <span class="vv-logo-sub">Construction &amp; Developer's</span>
                      </span>
                    </a>
                  </div>
                </div>
                <p class="mb-10"><strong>${DATA.company.tagline}.</strong><br>BUILD • DEVELOP • SELL • CONNECT</p>
                <p class="mb-0">${DATA.company.address}</p>
              </div>
            </div>

            <div class="col-lg-3 col-md-6">
              <div class="footer-widget footer-col-2">
                <ul class="footer-list">
                  <li><a href="about.html">About Us</a></li>
                  <li><a href="we-build.html">We Build (Services)</a></li>
                  <li><a href="our-work.html">Our Work</a></li>
                  <li><a href="land-for-sale.html">Land for Sale</a></li>
                  <li><a href="farmland.html">Farmland</a></li>
                  <li><a href="farmhouse.html">Farmhouse</a></li>
                </ul>
              </div>
            </div>

            <div class="col-lg-3 col-md-6">
              <div class="footer-widget footer-col-2 pl-0">
                <ul class="footer-list">
                  <li><a href="registration.html">Registration Details</a></li>
                  <li><a href="gallery.html">Site Gallery</a></li>
                  <li><a href="faq.html">FAQ &amp; Insights</a></li>
                  <li><a href="privacy-terms.html">Privacy &amp; Terms</a></li>
                  <li><a href="contact.html">Contact Us</a></li>
                </ul>
              </div>
            </div>

            <div class="col-lg-3 col-md-6">
              <div class="footer-widget">
                <div class="footer-address">
                  <a class="number" href="${DATA.company.phoneHref}">${DATA.company.phoneDisplay}</a>
                  <a class="mail" href="mailto:${DATA.company.email}">${DATA.company.email}</a>
                  <ul class="social-list">
                    <li><a href="https://wa.me/${DATA.company.whatsappNumber}" target="_blank" rel="noopener">WhatsApp</a></li>
                    <li><a href="#">Facebook</a></li>
                    <li><a href="#">Instagram</a></li>
                    <li><a href="#">Google Maps</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="copyright-area">
          <div class="container">
            <div class="copyright-content">
              <p>&copy; <span id="vv-year"></span> Vinayak Vihar Construction &amp; Developer's. All Rights Reserved.</p>
            </div>
          </div>
        </div>
        <div class="footer-text"><span>vinayak</span></div>
      </footer>

      <div class="vv-mobile-sticky-cta" aria-label="Quick contact actions">
        <a href="${DATA.company.phoneHref}" class="btn btn-dark flex-fill rounded-pill"><i class="fa-solid fa-phone me-1"></i> Call</a>
        <a href="https://wa.me/${DATA.company.whatsappNumber}" target="_blank" rel="noopener" class="btn btn-success flex-fill rounded-pill"><i class="fa-brands fa-whatsapp me-1"></i> WhatsApp</a>
        <button type="button" class="btn btn-warning flex-fill rounded-pill fw-semibold" data-vv-enquire="Quick Enquiry">Enquire</button>
      </div>
    `;

    const yr = document.getElementById("vv-year");
    if (yr) yr.textContent = String(new Date().getFullYear());
  }

  function renderEnquiryModal() {
    if (document.getElementById("vv-enquiry-dialog")) return;
    const dialog = document.createElement("dialog");
    dialog.id = "vv-enquiry-dialog";
    dialog.className = "p-0 border-0 rounded-4 shadow-lg";
    dialog.style.maxWidth = "540px";
    dialog.style.width = "calc(100% - 24px)";
    dialog.style.margin = "auto";
    dialog.innerHTML = `
      <div class="vv-form-card border-0">
        <div class="d-flex justify-content-between align-items-start mb-3">
          <div>
            <span class="small text-uppercase fw-bold" style="color:var(--tl-color-theme-primary)">Direct Enquiry</span>
            <h2 class="h4 mb-0">Request Details / Site Visit</h2>
          </div>
          <button type="button" id="vv-modal-close" class="btn btn-sm btn-outline-secondary rounded-circle" style="width:38px;height:38px" aria-label="Close enquiry form">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <form id="vv-modal-form" novalidate>
          <div class="vv-field">
            <label for="vv-m-subject">Enquiry For *</label>
            <input type="text" id="vv-m-subject" name="subject" required>
          </div>
          <div class="vv-field">
            <label for="vv-m-name">Full Name *</label>
            <input type="text" id="vv-m-name" name="name" autocomplete="name" required>
          </div>
          <div class="vv-field">
            <label for="vv-m-phone">Phone / WhatsApp *</label>
            <input type="tel" id="vv-m-phone" name="phone" autocomplete="tel" inputmode="tel" required pattern="[0-9+\\s-]{10,15}">
          </div>
          <div class="vv-field">
            <label for="vv-m-notes">Message</label>
            <textarea id="vv-m-notes" name="notes" rows="3" placeholder="Preferred date/time for call or site visit..."></textarea>
          </div>
          <div class="d-flex flex-wrap gap-2">
            <button type="submit" class="tl-primary-btn">Submit Enquiry <span class="icon"><i class="fa-regular fa-arrow-right"></i></span></button>
            <a id="vv-m-wa" href="#" target="_blank" rel="noopener" class="btn btn-success rounded-pill px-4 d-inline-flex align-items-center gap-2">
              <i class="fa-brands fa-whatsapp"></i> WhatsApp
            </a>
          </div>
          <div id="vv-m-status" class="vv-form-status is-success" role="status" aria-live="polite" hidden></div>
        </form>
      </div>
    `;
    document.body.appendChild(dialog);

    const form = dialog.querySelector("#vv-modal-form");
    const subjectInput = dialog.querySelector("#vv-m-subject");
    const nameInput = dialog.querySelector("#vv-m-name");
    const phoneInput = dialog.querySelector("#vv-m-phone");
    const notesInput = dialog.querySelector("#vv-m-notes");
    const statusBox = dialog.querySelector("#vv-m-status");
    const waBtn = dialog.querySelector("#vv-m-wa");

    function updateWaLink() {
      const text = encodeURIComponent(
        `Hello Vinayak Vihar, I am ${nameInput.value || "interested"}. Enquiry for: ${subjectInput.value}. Phone: ${phoneInput.value || "N/A"}. ${notesInput.value || ""}`
      );
      waBtn.href = `https://wa.me/${DATA.company.whatsappNumber}?text=${text}`;
    }

    [subjectInput, nameInput, phoneInput, notesInput].forEach((el) => {
      el.addEventListener("input", () => {
        el.removeAttribute("aria-invalid");
        updateWaLink();
      });
    });

    dialog.querySelector("#vv-modal-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let firstInvalid = null;
      [subjectInput, nameInput, phoneInput].forEach((el) => {
        if (!el.checkValidity()) {
          el.setAttribute("aria-invalid", "true");
          if (!firstInvalid) firstInvalid = el;
        }
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }
      statusBox.hidden = false;
      statusBox.textContent = `Thank you, ${nameInput.value}. Your enquiry for "${subjectInput.value}" has been recorded.`;
      form.reset();
    });

    window.openEnquiryModal = function (subjectText) {
      statusBox.hidden = true;
      subjectInput.value = subjectText || "General Enquiry";
      updateWaLink();
      dialog.showModal();
      nameInput.focus();
    };

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-vv-enquire]");
      if (trigger) {
        e.preventDefault();
        window.openEnquiryModal(trigger.getAttribute("data-vv-enquire"));
      }
    });
  }

  // Mount immediately so Antra's jQuery/meanmenu/main.js sees the DOM on ready
  renderHeader();
  renderFooter();

  // Sticky white-bg / black-text navbar on scroll
  function syncStickyHeader() {
    const header = document.querySelector(".header");
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", syncStickyHeader, { passive: true });
  syncStickyHeader();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderEnquiryModal);
  } else {
    renderEnquiryModal();
  }
})();
