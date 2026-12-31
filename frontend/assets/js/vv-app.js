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
                      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="1.5" y="1.5" width="41" height="41" rx="4" fill="#0B1220" stroke="#CAA05C" stroke-width="1.6"/>
                        <path d="M9.5 17.5L22 8.5L34.5 17.5" stroke="#F0C97D" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"/>
                        <path d="M12 19.5L17.5 33L22 22.5L26.5 33L32 19.5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="square" stroke-linejoin="miter"/>
                        <path d="M17.5 19.5L22 29.5L26.5 19.5" stroke="#CAA05C" stroke-width="1.6" stroke-linecap="square" stroke-linejoin="miter"/>
                        <line x1="10" y1="36.5" x2="34" y2="36.5" stroke="#CAA05C" stroke-width="1.5" stroke-linecap="square"/>
                      </svg>
                    </span>
                    <span class="vv-logo-text">
                      <span class="vv-logo-name">VINAYAK VIHAR</span>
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
            <a href="index.html" class="vv-logo-lockup">
              <span class="vv-logo-mark" aria-hidden="true">
                <svg width="34" height="34" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="1.5" y="1.5" width="41" height="41" rx="4" fill="#0B1220" stroke="#CAA05C" stroke-width="1.6"/>
                  <path d="M9.5 17.5L22 8.5L34.5 17.5" stroke="#F0C97D" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"/>
                  <path d="M12 19.5L17.5 33L22 22.5L26.5 33L32 19.5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="square" stroke-linejoin="miter"/>
                  <path d="M17.5 19.5L22 29.5L26.5 19.5" stroke="#CAA05C" stroke-width="1.6" stroke-linecap="square" stroke-linejoin="miter"/>
                  <line x1="10" y1="36.5" x2="34" y2="36.5" stroke="#CAA05C" stroke-width="1.5" stroke-linecap="square"/>
                </svg>
              </span>
              <span class="vv-logo-text">
                <span class="vv-logo-name">VINAYAK VIHAR</span>
              </span>
            </a>
            <button type="button" class="mobile-side-menu-close" aria-label="Close mobile menu">&times;</button>
          </div>
          <div class="side-menu-wrap"></div>
          <div class="side-menu-contact">
            <div class="vv-mob-cta">
              <button type="button" class="vv-ft-btn-gold w-100" data-vv-enquire="Site Visit / Consultation">Request Site Visit &rarr;</button>
            </div>
            <ul class="side-menu-list">
              <li><i class="fa-solid fa-phone" aria-hidden="true"></i><a href="${DATA.company.phoneHref}">${DATA.company.phoneDisplay}</a></li>
              <li><i class="fa-solid fa-envelope" aria-hidden="true"></i><a href="mailto:${DATA.company.email}">${DATA.company.email}</a></li>
              <li><i class="fa-solid fa-location-dot" aria-hidden="true"></i><span>${DATA.company.city}</span></li>
            </ul>
            <div class="vv-ft-social mt-3">
              <a href="#" aria-label="Facebook" title="Facebook"><i class="fa-brands fa-facebook-f" aria-hidden="true"></i></a>
              <a href="#" aria-label="Instagram" title="Instagram"><i class="fa-brands fa-instagram" aria-hidden="true"></i></a>
              <a href="#" aria-label="YouTube" title="YouTube"><i class="fa-brands fa-youtube" aria-hidden="true"></i></a>
              <a href="https://wa.me/${DATA.company.whatsappNumber}" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i></a>
              <a href="https://www.google.com/maps/search/Bhagalpur+Bihar" target="_blank" rel="noopener" aria-label="Google Maps" title="Find Us on Google Maps"><i class="fa-solid fa-map-location-dot" aria-hidden="true"></i></a>
            </div>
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
      <footer class="vv-footer-pro">
        <div class="container">
          <!-- Top Full-Width Horizontal Band (Brand + Primary CTA) -->
          <div class="vv-ft-top-band">
            <div class="vv-ft-brand-col">
              <a href="index.html" class="vv-logo-lockup">
                <span class="vv-logo-mark" aria-hidden="true">
                  <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="1.5" y="1.5" width="41" height="41" rx="4" fill="#0B1220" stroke="#CAA05C" stroke-width="1.6"/>
                    <path d="M9.5 17.5L22 8.5L34.5 17.5" stroke="#F0C97D" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"/>
                    <path d="M12 19.5L17.5 33L22 22.5L26.5 33L32 19.5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="square" stroke-linejoin="miter"/>
                    <path d="M17.5 19.5L22 29.5L26.5 19.5" stroke="#CAA05C" stroke-width="1.6" stroke-linecap="square" stroke-linejoin="miter"/>
                    <line x1="10" y1="36.5" x2="34" y2="36.5" stroke="#CAA05C" stroke-width="1.5" stroke-linecap="square"/>
                  </svg>
                </span>
                <span class="vv-logo-text">
                  <span class="vv-logo-name">VINAYAK VIHAR</span>
                </span>
              </a>
              <p class="vv-ft-tagline"><span>${DATA.company.tagline}</span></p>
              <p class="vv-ft-pillars">${DATA.company.pillars.join(" &bull; ")}</p>
            </div>

            <div class="vv-ft-cta-box">
              <div class="vv-ft-cta-text">
                <div class="vv-ft-eyebrow">
                  <span class="vv-ft-eyebrow-line"></span>
                  <span>START YOUR PROJECT</span>
                </div>
                <h3 class="vv-ft-statement">Build Your <span>Dream</span> in Bhagalpur</h3>
              </div>
              <div class="vv-ft-actions">
                <button type="button" class="vv-ft-btn-gold" data-vv-enquire="Site Visit / Consultation">Request Site Visit &rarr;</button>
                <a href="https://wa.me/${DATA.company.whatsappNumber}" target="_blank" rel="noopener" class="vv-ft-btn-wa"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp</a>
              </div>
            </div>
          </div>

          <!-- Middle Full-Width 4-Column Directory (with Direct Concierge) -->
          <div class="vv-ft-mid-band">
            <div class="vv-ft-col">
              <h4>We Build</h4>
              <ul>
                <li><a href="service-details.html?service=residential">Residential Buildings</a></li>
                <li><a href="service-details.html?service=commercial">Commercial Buildings</a></li>
                <li><a href="service-details.html?service=government">Govt. &amp; Institutional</a></li>
                <li><a href="service-details.html?service=interior">Interior Work</a></li>
                <li><a href="service-details.html?service=exterior">Exterior Work</a></li>
                <li><a href="service-details.html?service=planning">Planning &amp; Estimation</a></li>
                <li><a href="service-details.html?service=materials">Material Supply</a></li>
              </ul>
            </div>

            <div class="vv-ft-col">
              <h4>Properties</h4>
              <ul>
                <li><a href="our-work.html">Our Work (Projects)</a></li>
                <li><a href="land-for-sale.html">Land for Sale (Plots)</a></li>
                <li><a href="farmland.html">Farmland Listings</a></li>
                <li><a href="farmhouse.html">Farmhouse Properties</a></li>
              </ul>
            </div>

            <div class="vv-ft-col">
              <h4>Company</h4>
              <ul>
                <li><a href="about.html">About Us</a></li>
                <li><a href="registration.html">Registration &amp; RERA</a></li>
                <li><a href="gallery.html">Site Gallery</a></li>
                <li><a href="faq.html">FAQ &amp; Insights</a></li>
                <li><a href="privacy-terms.html">Privacy &amp; Terms</a></li>
                <li><a href="contact.html">Contact Us</a></li>
              </ul>
            </div>

            <div class="vv-ft-col">
              <h4>Office &amp; Concierge</h4>
              <div class="vv-ft-concierge">
                <span class="vv-ft-clabel">DIRECT CONCIERGE &bull; BHAGALPUR</span>
                <a href="${DATA.company.phoneHref}" class="vv-ft-phone">${DATA.company.phoneDisplay}</a>
                <a href="mailto:${DATA.company.email}" class="vv-ft-mail">${DATA.company.email}</a>
                <div class="vv-ft-concierge-meta">
                  <p class="vv-ft-meta"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${DATA.company.city}</p>
                  <p class="vv-ft-meta"><i class="fa-regular fa-clock" aria-hidden="true"></i> ${DATA.company.hours}</p>
                </div>
                <div class="vv-ft-social mt-3">
                  <a href="#" aria-label="Facebook" title="Facebook"><i class="fa-brands fa-facebook-f" aria-hidden="true"></i></a>
                  <a href="#" aria-label="Instagram" title="Instagram"><i class="fa-brands fa-instagram" aria-hidden="true"></i></a>
                  <a href="#" aria-label="YouTube" title="YouTube"><i class="fa-brands fa-youtube" aria-hidden="true"></i></a>
                  <a href="https://www.google.com/maps/search/Bhagalpur+Bihar" target="_blank" rel="noopener" aria-label="Google Maps" title="Find Us on Google Maps"><i class="fa-solid fa-map-location-dot" aria-hidden="true"></i></a>
                </div>
              </div>
            </div>
          </div>

          <!-- Service Corridors & Compliance Strip -->
          <div class="vv-ft-corridor-strip">
            <div class="vv-ft-chips">
              <span class="vv-ft-strip-lbl">SERVICE CORRIDORS</span>
              <span>Bhagalpur</span>
              <span>Zero Mile</span>
              <span>Sabour</span>
              <span>Tilkamanjhi</span>
              <span>Kahalgaon</span>
              <span>Sultanganj</span>
              <span>Naugachia</span>
            </div>
            <div class="vv-ft-trust-bar">
              <span class="vv-ft-trust-item"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> GST Registered</span>
              <span class="vv-ft-trust-item"><i class="fa-solid fa-certificate" aria-hidden="true"></i> Trade Licensed</span>
              <span class="vv-ft-trust-item"><i class="fa-solid fa-scale-balanced" aria-hidden="true"></i> RERA Verified</span>
            </div>
          </div>

          <!-- Bottom Bar -->
          <div class="vv-ft-bottom">
            <span>&copy; <span id="vv-year"></span> Vinayak Vihar Construction &amp; Developer's. All Rights Reserved.</span>
            <div class="vv-ft-bottom-right">
              <button type="button" class="vv-ft-top-btn" onclick="window.scrollTo({top:0,behavior:'smooth'})" aria-label="Back to top">Back to Top &uarr;</button>
            </div>
          </div>
        </div>
      </footer>

      <a href="${DATA.company.phoneHref}" class="vv-float-fab vv-float-call" aria-label="Call Vinayak Vihar" title="Call ${DATA.company.phoneDisplay}">
        <i class="fa-solid fa-phone" aria-hidden="true"></i>
      </a>
      <a href="https://wa.me/${DATA.company.whatsappNumber}" target="_blank" rel="noopener" class="vv-float-fab vv-float-wa" aria-label="Chat on WhatsApp" title="WhatsApp">
        <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
      </a>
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

  // Direct mobile drawer menu controller (independent of meanmenu/jQuery)
  (function initMobileDrawer() {
    const sideMenu = document.querySelector(".mobile-side-menu");
    const sideOverlay = document.querySelector(".mobile-side-menu-overlay");
    const sideWrap = document.querySelector(".mobile-side-menu .side-menu-wrap");
    const toggles = document.querySelectorAll(".mobile-side-menu-toggle");
    const closeBtn = document.querySelector(".mobile-side-menu-close");

    if (sideWrap && !sideWrap.innerHTML.trim()) {
      const link = (href, label, icon) =>
        `<li class="${isCurrent(href) ? "is-active" : ""}"><a href="${href}"><span class="vv-mob-lbl"><i class="${icon} vv-mob-ico" aria-hidden="true"></i>${label}</span><i class="fa-solid fa-chevron-right vv-mob-chev" aria-hidden="true"></i></a></li>`;
      sideWrap.innerHTML = `
        <nav aria-label="Mobile navigation">
          <ul class="vv-mob-nav">
            ${link("index.html", "Home", "fa-solid fa-house")}
            <li class="vv-mob-drop ${isCurrent("we-build.html") || isCurrent("service-details.html") ? "is-active" : ""}">
              <button type="button" class="vv-mob-drop-btn" aria-expanded="false">
                <span class="vv-mob-lbl"><i class="fa-solid fa-helmet-safety vv-mob-ico" aria-hidden="true"></i>We Build</span>
                <i class="fa-solid fa-chevron-down vv-mob-chev" aria-hidden="true"></i>
              </button>
              <ul class="vv-mob-sub" hidden>
                <li><a href="we-build.html">All Services Overview</a></li>
                <li><a href="service-details.html?service=residential">Residential Buildings</a></li>
                <li><a href="service-details.html?service=commercial">Commercial Buildings</a></li>
                <li><a href="service-details.html?service=government">Govt. &amp; Institutional</a></li>
                <li><a href="service-details.html?service=interior">Interior Work</a></li>
                <li><a href="service-details.html?service=exterior">Exterior Work</a></li>
                <li><a href="service-details.html?service=planning">Planning &amp; Estimation</a></li>
                <li><a href="service-details.html?service=materials">Material Supply</a></li>
              </ul>
            </li>
            ${link("our-work.html", "Our Work", "fa-solid fa-briefcase")}
            ${link("land-for-sale.html", "Land for Sale", "fa-solid fa-map-location-dot")}
            ${link("farmland.html", "Farmland", "fa-solid fa-seedling")}
            ${link("farmhouse.html", "Farmhouse", "fa-solid fa-house-chimney")}
            <li class="vv-mob-drop ${isCurrent("about.html") || isCurrent("registration.html") || isCurrent("gallery.html") || isCurrent("faq.html") || isCurrent("privacy-terms.html") ? "is-active" : ""}">
              <button type="button" class="vv-mob-drop-btn" aria-expanded="false">
                <span class="vv-mob-lbl"><i class="fa-solid fa-building vv-mob-ico" aria-hidden="true"></i>Company</span>
                <i class="fa-solid fa-chevron-down vv-mob-chev" aria-hidden="true"></i>
              </button>
              <ul class="vv-mob-sub" hidden>
                <li><a href="about.html">About Us</a></li>
                <li><a href="registration.html">Registration &amp; RERA</a></li>
                <li><a href="gallery.html">Site Gallery</a></li>
                <li><a href="faq.html">FAQ &amp; Insights</a></li>
                <li><a href="privacy-terms.html">Privacy &amp; Terms</a></li>
              </ul>
            </li>
            ${link("contact.html", "Contact", "fa-solid fa-phone")}
          </ul>
        </nav>
      `;

      sideWrap.querySelectorAll(".vv-mob-drop-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const parent = btn.closest(".vv-mob-drop");
          const sub = parent ? parent.querySelector(".vv-mob-sub") : null;
          if (!parent || !sub) return;
          const opening = sub.hidden;
          sub.hidden = !opening;
          parent.classList.toggle("is-open", opening);
          btn.setAttribute("aria-expanded", opening ? "true" : "false");
        });
      });
    }

    const closeMenu = () => {
      if (sideMenu) sideMenu.classList.remove("is-open");
      if (sideOverlay) sideOverlay.classList.remove("is-open");
    };

    toggles.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (sideMenu) sideMenu.classList.toggle("is-open");
        if (sideOverlay) sideOverlay.classList.toggle("is-open");
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeMenu);
    if (sideOverlay) sideOverlay.addEventListener("click", closeMenu);
  })();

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
