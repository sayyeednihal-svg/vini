(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const splash = document.getElementById("boot-splash");
  const SPLASH_MS = 5000;

  function finishSplash() {
    if (!splash || splash.classList.contains("is-done")) return;
    splash.classList.add("is-done");
    document.body.classList.remove("is-booting");
    document.body.classList.add("is-ready");
    window.setTimeout(() => {
      splash.remove();
    }, reduceMotion ? 0 : 850);
  }

  window.setTimeout(finishSplash, reduceMotion ? 800 : SPLASH_MS);

  const plans = {
    "2bhk": {
      title: "2 BHK Signature Residence",
      subtitle: "Flats 101 · 201 · 301 · 401 · 501 · 601 · 701",
      area: "991.15 sq.ft. carpet",
      facing: "East-West Cross-Ventilated Layout with Glass-Railed Terrace",
      iso: "assets/img_plan_2bhk_iso.jpg",
      highlights: [
        "Only 2 residences per floor for complete privacy",
        "Zero-wastage corridor planning with 800×800 matt vitrified tiles",
        "8-to-10 person elevator right outside your foyer",
      ],
      rooms: [
        { code: "A", name: "Living Room", size: "13'0\" × 15'3\"", note: "Expansive living lounge opening onto private terrace" },
        { code: "B", name: "Terrace Balcony", size: "13'0\" × 4'5\"", note: "Toughened glass railing with outdoor seating width" },
        { code: "C", name: "Kitchen & Dining", size: "9'6\" × 16'1\"", note: "Granite platform with integrated 4-seat dining bay" },
        { code: "D", name: "Dry Balcony", size: "Utility Bay", note: "Granite utility counter & washing machine point" },
        { code: "E", name: "WC / Bath (×2)", size: "Dual baths", note: "Full-width granite frames & Jaquar Opal S.S. fittings" },
        { code: "F", name: "Kids Bedroom", size: "13'0\" × 14'3\"", note: "Corner window ventilation with dedicated wardrobe niche" },
        { code: "G", name: "Master Bedroom", size: "13'0\" × 16'5\"", note: "Generous master suite with attached en-suite bath" },
      ],
    },
    "3bhk": {
      title: "3 BHK Grand Residence",
      subtitle: "Flats 102 · 202 · 302 · 402 · 502 · 602 · 702",
      area: "1,445.60 sq.ft. carpet",
      facing: "Dual-Master Corner Suite with 18'10\" Grand Terrace",
      iso: "assets/img_plan_3bhk_iso.jpg",
      highlights: [
        "Dual Master Bedrooms with dedicated en-suite bathrooms",
        "18'10\" wide living & terrace frontage overlooking Sahakar Nagar",
        "Includes dedicated puzzle car & scooter parking bays",
      ],
      rooms: [
        { code: "A", name: "Grand Living Room", size: "18'10\" × 15'3\"", note: "Palatial entertaining zone with wide terrace frontage" },
        { code: "B", name: "Panoramic Terrace", size: "18'10\" × 4'5\"", note: "Full-span architectural glass railing balcony" },
        { code: "C", name: "Kitchen & Dining", size: "10'4\" × 21'8\"", note: "6-seater formal dining + granite chef's kitchen" },
        { code: "D", name: "Dry Balcony", size: "Utility Bay", note: "Dedicated service balcony with granite counter" },
        { code: "E", name: "WC / Bath (×3)", size: "Three baths", note: "Three designer baths with Jaquar Opal S.S. range" },
        { code: "F", name: "Kids Bedroom", size: "9'2\" × 16'5\"", note: "Full-length bedroom with study & wardrobe bay" },
        { code: "G", name: "Master Bedroom", size: "14'3\" × 16'5\"", note: "Primary corner master suite with en-suite bath" },
        { code: "H", name: "2nd Master Bedroom", size: "11'8\" × 15'3\"", note: "Second full master suite with private bath & closet" },
      ],
    },
  };

  const floorPlan2d = "assets/img_floor_plan_2d.jpg";

  const specifications = [
    { category: "structure", badge: "INVERTER BACKUP", title: "8-to-10-Person Capacity Elevator", detail: "High-speed passenger lift (1.90m × 1.95m shaft) equipped with seamless inverter backup for uninterrupted vertical mobility." },
    { category: "structure", badge: "15 CARS + 15 SCOOTERS", title: "Automated Puzzle Parking", detail: "Engineered mechanical puzzle parking system for 15 cars & 15 scooters supported by dedicated inverter power backup." },
    { category: "structure", badge: "ALL FLOORS", title: "Granite Entrance Lobby & Staircase", detail: "Natural granite flooring across the grand entrance lobby, extending seamlessly across treads and risers on all 7 floors." },
    { category: "structure", badge: "WEATHER SHIELD", title: "Sand-Faced Weather Shield Exterior", detail: "Double-coat external sand-faced plaster finished with premium acrylic weather-shield paint for long-term monsoon resilience." },
    { category: "interiors", badge: "800 × 800 MM", title: "800 × 800 Matt Vitrified Flooring", detail: "Large-format 800 × 800 mm satin-matt vitrified tiles across living, dining, and bedrooms for sleek minimal grout lines." },
    { category: "interiors", badge: "PLASTIC PAINT", title: "PoP / Gypsum Smooth Wall Finish", detail: "Precision PoP/gypsum internal wall plaster finished with velvet-smooth interior plastic emulsion paint." },
    { category: "interiors", badge: "TEAK WOOD", title: "125 × 75 Teak Wood Main Door Frame", detail: "Heavy-section 125 × 75 mm seasoned Teak Wood main entrance frame built for acoustic insulation and lasting elegance." },
    { category: "interiors", badge: "ALL BALCONIES", title: "Toughened Glass Balcony Railings", detail: "Architectural laminated glass railings across all front terraces and balconies for unobstructed daylight and views." },
    { category: "kitchen", badge: "DUAL GRANITE", title: "Granite Kitchen & Utility Counters", detail: "Mirror-polished granite worktops provided in both the main kitchen and the adjacent dry utility balcony." },
    { category: "kitchen", badge: "UP TO FALSE CEILING", title: "Full-Height Designer Bath Dado", detail: "300 × 450 mm matt finish vitrified wall dado extending cleanly up to the false ceiling level in all bathrooms." },
    { category: "kitchen", badge: "FULL WALL WIDTH", title: "Full-Width Granite Bath Door Frames", detail: "Moisture-proof, full wall-width natural granite door frames for every bathroom and toilet entrance." },
    { category: "kitchen", badge: "JAQUAR OPAL", title: "Jaquar Opal S.S. Bathroom Fittings", detail: "Curated Jaquar Opal range sanitary & brushed stainless-steel finish CP fittings across every washroom." },
    { category: "security", badge: "ALL COMMON AREAS", title: "24/7 Common Area CCTV Surveillance", detail: "High-definition CCTV monitoring across entrance foyer, stilt puzzle parking, elevator lobby, and perimeter gates." },
    { category: "security", badge: "WATER SOFTENER", title: "Central Bore Water Softener Plant", detail: "Dedicated water softening plant treating borewell supply to protect skin, hair, and premium Jaquar fittings." },
  ];

  const landmarks = [
    { name: "Aranyeshwar Mandir", category: "Heritage Landmark", distance: "Opposite Site · 1 min" },
    { name: "Taware Bakery", category: "Daily Convenience", distance: "2 mins walk" },
    { name: "Shinde High School", category: "Education", distance: "3 mins drive" },
    { name: "Gajanan Maharaj Math", category: "Spiritual Center", distance: "4 mins drive" },
    { name: "Taljai Road & Tekdi", category: "Green Hills", distance: "5 mins drive" },
    { name: "City Pride · Satara Rd", category: "Entertainment & Transit", distance: "5 mins drive" },
    { name: "Bibwewadi Junction", category: "Residential Hub", distance: "6 mins drive" },
    { name: "Katraj Corridor", category: "Highway Access", distance: "8 mins drive" },
  ];

  const header = document.getElementById("site-header");
  const progress = document.getElementById("scroll-progress");
  const heroMedia = document.querySelector(".hero-media");
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("site-nav");
  const planImage = document.getElementById("plan-image");
  const planTitle = document.getElementById("plan-title");
  const planSubtitle = document.getElementById("plan-subtitle");
  const planArea = document.getElementById("plan-area");
  const planFacing = document.getElementById("plan-facing");
  const planHighlights = document.getElementById("plan-highlights");
  const roomList = document.getElementById("room-list");
  const planVisitCta = document.getElementById("plan-visit-cta");
  const planPanel = document.getElementById("plan-panel");
  const specGrid = document.getElementById("spec-grid");
  const landmarkList = document.getElementById("landmark-list");
  const visitForm = document.getElementById("visit-form");
  const formStatus = document.getElementById("form-status");
  const unitSelect = visitForm?.querySelector('[name="unit"]');
  const mobileDock = document.getElementById("mobile-dock");
  const whatsappNumber = "919119595277";
  const whatsappLinks = [
    document.getElementById("hero-whatsapp"),
    document.getElementById("builder-whatsapp"),
    document.getElementById("location-whatsapp"),
    document.getElementById("contact-whatsapp"),
    document.getElementById("dock-whatsapp"),
    document.getElementById("whatsapp-fab"),
  ].filter(Boolean);

  let activePlan = "2bhk";
  let activeView = "iso";
  let lastScrollY = 0;
  let ticking = false;

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  function defaultWhatsAppMessage(unitKey = activePlan) {
    const unitLabel = unitKey === "2bhk" ? "2 BHK Signature" : "3 BHK Grand";
    return `Namaste, I am interested in Vinayak Sadanika (${unitLabel}) at Sahakar Nagar, Pune. Please share availability and site visit details.`;
  }

  function syncWhatsAppLinks(unitKey = activePlan) {
    const href = buildWhatsAppUrl(defaultWhatsAppMessage(unitKey));
    whatsappLinks.forEach((link) => {
      link.href = href;
    });
  }

  function renderPlan(key) {
    const plan = plans[key];
    if (!plan) return;
    activePlan = key;
    planPanel.dataset.active = key;
    planPanel.classList.remove("is-swapping");
    void planPanel.offsetWidth;
    planPanel.classList.add("is-swapping");

    planTitle.textContent = plan.title;
    planSubtitle.textContent = plan.subtitle;
    planArea.textContent = plan.area;
    planFacing.textContent = plan.facing;
    planVisitCta.textContent = key === "2bhk" ? "Enquire for 2 BHK" : "Enquire for 3 BHK";
    if (unitSelect) unitSelect.value = key;
    syncWhatsAppLinks(key);

    planHighlights.innerHTML = plan.highlights.map((item) => `<li>${item}</li>`).join("");
    roomList.innerHTML = plan.rooms
      .map(
        (room, index) => `
      <div class="room-item" style="animation-delay:${index * 45}ms">
        <span class="room-code">${room.code}</span>
        <div>
          <strong>${room.name}</strong>
          <small>${room.note}</small>
        </div>
        <span class="room-size">${room.size}</span>
      </div>`
      )
      .join("");

    setPlanImage(activeView === "2d" ? floorPlan2d : plan.iso, plan.title);
  }

  function setPlanImage(src, title) {
    planImage.classList.add("is-switching");
    window.setTimeout(() => {
      planImage.src = src;
      planImage.alt =
        activeView === "2d"
          ? "Architectural 2D floor plan of Vinayak Sadanika"
          : `Isometric floor plan of the ${title}`;
      planImage.classList.remove("is-switching");
    }, 180);
  }

  document.querySelectorAll(".plan-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".plan-tab").forEach((el) => {
        el.classList.toggle("is-active", el === tab);
        el.setAttribute("aria-selected", el === tab ? "true" : "false");
      });
      renderPlan(tab.dataset.plan);
    });
  });

  document.querySelectorAll(".view-mode").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeView = btn.dataset.view;
      document.querySelectorAll(".view-mode").forEach((el) => {
        el.classList.toggle("is-active", el === btn);
      });
      const plan = plans[activePlan];
      setPlanImage(activeView === "2d" ? floorPlan2d : plan.iso, plan.title);
    });
  });

  function renderSpecs(category = "all") {
    specGrid.innerHTML = specifications
      .filter((spec) => category === "all" || spec.category === category)
      .map(
        (spec, index) => `
      <article class="spec-item" style="animation-delay: ${index * 45}ms">
        <span class="spec-badge">${spec.badge}</span>
        <h3>${spec.title}</h3>
        <p>${spec.detail}</p>
      </article>`
      )
      .join("");
  }

  document.querySelectorAll(".spec-filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".spec-filter").forEach((el) => {
        el.classList.toggle("is-active", el === btn);
      });
      renderSpecs(btn.dataset.category);
    });
  });

  landmarkList.innerHTML = landmarks
    .map(
      (item, index) => `
    <li style="animation-delay:${index * 55}ms">
      <div>
        <strong>${item.name}</strong>
        <span>${item.category}</span>
      </div>
      <em>${item.distance}</em>
    </li>`
    )
    .join("");

  function updateScrollUI() {
    const y = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(y / docHeight, 1) : 0;

    if (progress) progress.style.width = `${ratio * 100}%`;
    header.classList.toggle("is-scrolled", y > 24);

    if (!reduceMotion && window.innerWidth > 760) {
      const goingDown = y > lastScrollY && y > 140;
      header.classList.toggle("is-hidden", goingDown && !siteNav?.classList.contains("is-open"));
    } else {
      header.classList.remove("is-hidden");
    }

    if (!reduceMotion && heroMedia) {
      const parallax = Math.min(y * 0.28, 140);
      heroMedia.style.setProperty("--parallax", `${parallax}px`);
    }

    if (mobileDock) {
      mobileDock.style.opacity = y > 220 ? "1" : "0";
      mobileDock.style.pointerEvents = y > 220 ? "auto" : "none";
      mobileDock.style.transform = y > 220 ? "none" : "translateY(18px)";
    }

    lastScrollY = y;
    ticking = false;
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(updateScrollUI);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  updateScrollUI();

  if (mobileDock) {
    mobileDock.style.transition = "opacity 0.35s ease, transform 0.35s ease";
  }

  navToggle?.addEventListener("click", () => {
    const open = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  });

  siteNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle?.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav?.classList.contains("is-open")) {
      siteNav.classList.remove("is-open");
      navToggle?.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
  });

  const revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  const metricEls = document.querySelectorAll(".metric-value");
  let metricsDone = false;
  const metricsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || metricsDone) return;
        metricsDone = true;
        metricEls.forEach((el, index) => {
          window.setTimeout(() => animateCount(el), index * 90);
        });
        metricsObserver.disconnect();
      });
    },
    { threshold: 0.35 }
  );
  const metricsRow = document.querySelector(".metrics-row");
  if (metricsRow) metricsObserver.observe(metricsRow);

  function animateCount(el) {
    if (reduceMotion) {
      el.textContent = `${el.dataset.count || 0}${el.dataset.suffix || ""}`;
      return;
    }
    const target = Number(el.dataset.count || 0);
    const suffix = el.dataset.suffix || "";
    const duration = 1200;
    const start = performance.now();

    function frame(now) {
      const progressValue = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progressValue, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progressValue < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  unitSelect?.addEventListener("change", () => {
    syncWhatsAppLinks(unitSelect.value);
  });

  visitForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(visitForm);
    const name = String(data.get("fullName") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const unit = String(data.get("unit") || "3bhk");
    const day = String(data.get("day") || "");
    const notes = String(data.get("notes") || "").trim();

    if (!name || !phone) {
      formStatus.textContent = "Please add your name and phone number.";
      return;
    }

    const unitLabel = unit === "2bhk" ? "2 BHK Signature" : "3 BHK Grand";
    const message = [
      "Namaste, I would like to book a site visit for Vinayak Sadanika.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Preferred unit: ${unitLabel}`,
      `Preferred day: ${day}`,
      `Notes: ${notes || "—"}`,
    ].join("\n");

    formStatus.textContent = "Opening WhatsApp with your message…";
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  });

  syncWhatsAppLinks("2bhk");
  renderPlan("2bhk");
  renderSpecs("all");
})();
