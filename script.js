/* Smilyn Partners — dependency-free interactions. */

(function () {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });
  const whole = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 });
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let modalOpen = false;
  let pauseHeroJourney = () => {};
  let resumeHeroJourney = () => {};

  /* Header + mobile menu */
  const header = $(".site-header");
  const menuToggle = $(".menu-toggle");
  const mobileNav = $("#mobile-nav");
  const updateHeader = () => {
    header.classList.toggle("is-stuck", window.scrollY > 12);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    header.style.setProperty("--scroll-progress", max > 0 ? String(Math.min(1, window.scrollY / max)) : "0");
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    mobileNav.hidden = true;
  };
  menuToggle.addEventListener("click", () => {
    if (menuToggle.getAttribute("aria-expanded") === "true") return closeMenu();
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
    mobileNav.hidden = false;
  });
  $$("a", mobileNav).forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("resize", () => {
    if (window.innerWidth > 1080 && !mobileNav.hidden) closeMenu();
  });

  /* Ambient pause + capped pointer parallax */
  document.addEventListener("visibilitychange", () => {
    document.body.classList.toggle("is-paused", document.hidden);
  });

  if (!reducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const hero = $(".hero");
    const art = $(".hero-art");
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
    const tick = () => {
      cx += (tx - cx) * .08;
      cy += (ty - cy) * .08;
      art.style.setProperty("--px", cx.toFixed(2) + "px");
      art.style.setProperty("--py", cy.toFixed(2) + "px");
      if (Math.abs(tx - cx) > .05 || Math.abs(ty - cy) > .05) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = null;
      }
    };
    hero.addEventListener("pointermove", (event) => {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      hero.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
      hero.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
      tx = (x - .5) * 26;
      ty = (y - .5) * 18;
      if (!raf) raf = requestAnimationFrame(tick);
    });
    hero.addEventListener("pointerleave", () => {
      hero.style.setProperty("--gx", "78%");
      hero.style.setProperty("--gy", "32%");
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(tick);
    });
  }

  /* Hero: one synchronised timeline drives ad copy, calendar fill, arc journey and card flips.
     One beat = arc offset + matching card flip in the same frame. */
  const enquiryCopy = $("#enquiry-copy");
  const adStage = $("#hero-ad-stage");
  const adCal = $("#ad-cal");
  const adCount = $("#ad-count");
  if (adStage && enquiryCopy) {
    const heroArt = $(".hero-art");
    const flipCards = $$(".flip-card", heroArt);
    const enquiries = [
      "Clear aligners · Bristol",
      "Teeth whitening · Manchester",
      "Composite bonding · Leeds",
      "Smile makeovers · Cardiff",
      "Retainers · Brighton"
    ];
    const cardsInOrder = [
      $(".float-card--one", heroArt),
      $(".float-card--two", heroArt),
      $(".float-card--three", heroArt)
    ];
    const adSlots = [
      ["9:00", "Clear aligners", "New enquiry"],
      ["9:30", "Teeth whitening", "Consult booked"],
      ["10:00", "Composite bonding", "New enquiry"],
      ["10:30", "Smile makeover", "Consult booked"],
      ["11:00", "Retainers", "New enquiry"],
      ["11:30", "Clear aligners", "Consult booked"]
    ];
    if (adCal) {
      adCal.innerHTML = adSlots.map((s) => (
        '<div class="ad-slot"><span class="ad-time">' + s[0] + '</span><span class="ad-open">Open slot</span><span class="ad-fill">' + s[1] + '<small>' + s[2] + '</small></span></div>'
      )).join("");
    }
    const adSlotEls = $$(".ad-slot", heroArt);
    const stageGap = 1400;
    const stageStart = 1200;
    let enquiryIndex = 0;
    let swapTimer = null;
    let journeyTimer = null;
    let journeyTimers = [];
    let adRaf = null;

    const advanceEnquiry = () => {
      enquiryCopy.classList.add("is-swapping");
      swapTimer = window.setTimeout(() => {
        enquiryIndex = (enquiryIndex + 1) % enquiries.length;
        enquiryCopy.textContent = enquiries[enquiryIndex];
        enquiryCopy.classList.remove("is-swapping");
      }, 160);
    };
    const setScene = (n) => {
      adStage.classList.toggle("is-scene-1", n === 1);
      adStage.classList.toggle("is-scene-2", n === 2);
      adStage.classList.toggle("is-scene-3", n === 3);
    };
    const countTo = (target) => {
      if (!adCount) return;
      if (adRaf) { cancelAnimationFrame(adRaf); adRaf = null; }
      if (reducedMotion) { adCount.textContent = String(target); return; }
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / 1400);
        const eased = 1 - Math.pow(1 - t, 3);
        adCount.textContent = String(Math.round(target * eased));
        if (t < 1) adRaf = requestAnimationFrame(tick);
      };
      adRaf = requestAnimationFrame(tick);
    };

    const resetJourney = () => {
      journeyTimers.forEach((timer) => window.clearTimeout(timer));
      journeyTimers = [];
      heroArt.dataset.journey = "0";
      flipCards.forEach((card) => card.classList.remove("is-flipped", "is-linked", "is-selected"));
    };
    const later = (fn, delay) => journeyTimers.push(window.setTimeout(fn, delay));

    /* One beat = arc offset + matching card flip in the same frame. */
    const runJourney = () => {
      resetJourney();
      setScene(1);
      if (adCount) adCount.textContent = "0";
      adSlotEls.forEach((s) => s.classList.remove("is-filled"));

      later(() => {
        setScene(2);
        advanceEnquiry();
        countTo(38);
      }, 700);

      adSlotEls.forEach((slot, i) => later(() => slot.classList.add("is-filled"), 1100 + i * 260));
      cardsInOrder.forEach((card, index) => {
        later(() => {
          heroArt.dataset.journey = String(index + 1);
          card.classList.add("is-linked", "is-flipped");
        }, stageStart + index * stageGap);
      });

      later(() => setScene(3), 5200);
      later(() => {
        setScene(1);
        if (adCount) adCount.textContent = "0";
        adSlotEls.forEach((s) => s.classList.remove("is-filled"));
      }, 8200);
    };

    const startEnquiry = () => {
      if (modalOpen || document.hidden || reducedMotion) return;
      if (!journeyTimer) {
        journeyTimer = window.setInterval(runJourney, 9000);
        runJourney();
      }
    };
    const stopEnquiry = () => {
      if (journeyTimer) { window.clearInterval(journeyTimer); journeyTimer = null; }
      if (swapTimer) { window.clearTimeout(swapTimer); swapTimer = null; }
      if (adRaf) { cancelAnimationFrame(adRaf); adRaf = null; }
      enquiryCopy.classList.remove("is-swapping");
      resetJourney();
      setScene(1);
      if (adCount) adCount.textContent = "0";
      adSlotEls.forEach((s) => s.classList.remove("is-filled"));
    };
    pauseHeroJourney = stopEnquiry;
    resumeHeroJourney = startEnquiry;

    heroArt.addEventListener("pointerenter", startEnquiry);
    heroArt.addEventListener("focusin", startEnquiry);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopEnquiry(); else startEnquiry();
    });

    if (reducedMotion) {
      setScene(3);
      if (adCount) adCount.textContent = "38";
      adSlotEls.forEach((s) => s.classList.add("is-filled"));
    } else {
      startEnquiry();
    }
  }

  /* Illustrative clinic diary: example slots fill once the hero enters. */
  const calendar = $("#ad-cal");
  if (calendar) {
    const diarySlots = [
      ["9:00", "Clear aligners", "New enquiry"],
      ["9:30", "Teeth whitening", "Consult booked"],
      ["10:00", "Composite bonding", "New enquiry"],
      ["10:30", "Smile makeover", "Consult booked"],
      ["11:00", "Retainers", "New enquiry"],
      ["11:30", "Clear aligners", "Consult booked"]
    ];
    calendar.innerHTML = diarySlots.map((slot) => (
      '<div class="ad-slot"><span class="ad-time">' + slot[0] + '</span><span class="ad-open">Open slot</span><span class="ad-fill">' + slot[1] + '<small>' + slot[2] + '</small></span></div>'
    )).join("");
    const slots = $$(".ad-slot", calendar);
    const flowStages = $$(".flow-stage", $("#lead-flow") || document);
    const flowConnectors = $$(".flow-connector", $("#lead-flow") || document);
    let diaryTimers = [];
    let flowTimers = [];
    let diaryLoop = null;
    const resetFlow = () => {
      flowTimers.forEach((timer) => window.clearTimeout(timer));
      flowTimers = [];
      flowStages.forEach((stage) => stage.classList.remove("is-active", "is-done"));
      flowConnectors.forEach((connector) => connector.classList.remove("is-complete"));
    };
    const completeFlow = () => {
      flowStages.forEach((stage, index) => {
        stage.classList.toggle("is-active", index === flowStages.length - 1);
        stage.classList.toggle("is-done", index < flowStages.length - 1);
      });
      flowConnectors.forEach((connector) => connector.classList.add("is-complete"));
    };
    const runFlow = () => {
      resetFlow();
      flowStages.forEach((stage, index) => {
        flowTimers.push(window.setTimeout(() => {
          flowStages.forEach((other, otherIndex) => {
            other.classList.toggle("is-active", otherIndex === index);
            other.classList.toggle("is-done", otherIndex < index);
          });
          flowConnectors.forEach((connector, connectorIndex) => {
            connector.classList.toggle("is-complete", connectorIndex < index);
          });
        }, 500 + index * 2200));
      });
    };
    const resetDiary = () => {
      diaryTimers.forEach((timer) => window.clearTimeout(timer));
      diaryTimers = [];
      resetFlow();
      slots.forEach((slot) => slot.classList.remove("is-filled"));
    };
    const runDiary = () => {
      resetDiary();
      runFlow();
      slots.forEach((slot, index) => {
        diaryTimers.push(window.setTimeout(() => slot.classList.add("is-filled"), 700 + index * 220));
      });
    };
    const startDiary = () => {
      if (document.hidden || reducedMotion || diaryLoop) return;
      runDiary();
      diaryLoop = window.setInterval(runDiary, 9000);
    };
    const stopDiary = () => {
      if (diaryLoop) {
        window.clearInterval(diaryLoop);
        diaryLoop = null;
      }
      resetDiary();
    };
    if (reducedMotion) {
      slots.forEach((slot) => slot.classList.add("is-filled"));
      completeFlow();
    }
    else startDiary();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopDiary();
      else startDiary();
    });
  }

  /* Magnetic CTAs and capped card tilt (max: 3 degrees) */
  if (!reducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const motionClamp = (n, min, max) => Math.min(max, Math.max(min, n));
    $$(".btn--live").forEach((btn) => {
      btn.addEventListener("pointermove", (event) => {
        const rect = btn.getBoundingClientRect();
        const mx = motionClamp((event.clientX - rect.left - rect.width / 2) * .12, -6, 6);
        const my = motionClamp((event.clientY - rect.top - rect.height / 2) * .12, -6, 6);
        btn.style.setProperty("--mx", mx.toFixed(2) + "px");
        btn.style.setProperty("--my", my.toFixed(2) + "px");
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.setProperty("--mx", "0px");
        btn.style.setProperty("--my", "0px");
      });
    });
    $$(".tilt-card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const rx = motionClamp((event.clientY - rect.top - rect.height / 2) / rect.height * -3, -3, 3);
        const ry = motionClamp((event.clientX - rect.left - rect.width / 2) / rect.width * 3, -3, 3);
        card.style.setProperty("--rx", rx.toFixed(2) + "deg");
        card.style.setProperty("--ry", ry.toFixed(2) + "deg");
      });
      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* Comparison cards respond to pointer and keyboard focus */
  const compareCols = $$(".compare-col");
  const setCompareFocus = (active) => {
    compareCols.forEach((col) => col.classList.toggle("is-focused", col === active));
    $$(".compare-row", active).forEach((row) => row.classList.add("is-active"));
  };
  const clearCompareFocus = () => {
    compareCols.forEach((col) => col.classList.remove("is-focused"));
    $$(".compare-row").forEach((row) => row.classList.remove("is-active"));
  };
  compareCols.forEach((col) => {
    col.addEventListener("pointerenter", () => setCompareFocus(col));
    col.addEventListener("pointerleave", clearCompareFocus);
    col.addEventListener("focus", () => setCompareFocus(col));
    col.addEventListener("blur", clearCompareFocus);
  });

  /* Calculator count-up, once on first view */
  let counted = false;
  let countToken = 0;
  function countUpOnce() {
    if (counted || reducedMotion) return;
    counted = true;
    const token = countToken;
    const fields = [
      ["#result-net", (v) => gbp.format(v)],
      ["#result-gross", (v) => gbp.format(v)],
      ["#result-fee", (v) => "− " + gbp.format(v)],
      ["#result-cases", (v) => whole.format(v) + " treatments started / month"],
      ["#result-share", (v) => whole.format(v) + "%"]
    ];
    fields.forEach(([selector, format]) => {
      const el = $(selector);
      const target = parseFloat(String(el.textContent).replace(/[^0-9.-]/g, ""));
      if (!Number.isFinite(target) || target === 0) return;
      const start = performance.now();
      const tick = (now) => {
        if (token !== countToken) return;
        const t = Math.min(1, (now - start) / 950);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = format(target * eased);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  /* Scroll reveal */
  const revealables = $$(".reveal, .review-card");
  revealables.forEach((el) => { if (!el.classList.contains("reveal")) el.classList.add("reveal"); });
  if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (entry.target.classList.contains("calc-result")) countUpOnce();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    revealables.forEach((el) => observer.observe(el));
  } else {
    revealables.forEach((el) => el.classList.add("is-visible"));
  }

  /* Partner economics calculator */
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const read = (id, fallback, min, max) => {
    const n = parseFloat($("#" + id).value);
    return Number.isFinite(n) ? clamp(n, min, max) : fallback;
  };
  const asPercent = (n) => n / 100;

  function snapshot() {
    return {
      consults: read("consults", 60, 0, 1000),
      attendance: read("attendance", 80, 0, 100),
      acceptance: read("acceptance", 45, 0, 100),
      caseValue: read("case-value", 3200, 0, 100000),
      feeRate: read("fee-rate", 18, 0, 100)
    };
  }

  function model(s) {
    const attended = s.consults * asPercent(s.attendance);
    const started = attended * asPercent(s.acceptance);
    const gross = started * s.caseValue;
    const fee = gross * asPercent(s.feeRate);
    return { started, gross, fee, net: gross - fee, share: 100 - s.feeRate };
  }

  function render() {
    countToken++;
    const r = model(snapshot());
    $("#result-net").textContent = gbp.format(r.net);
    $("#result-cases").textContent = whole.format(r.started) + " treatments started / month";
    $("#result-gross").textContent = gbp.format(r.gross);
    $("#result-fee").textContent = "− " + gbp.format(r.fee);
    $("#result-share").textContent = whole.format(r.share) + "%";
  }

  $$("#calc-form input").forEach((input) => {
    input.addEventListener("input", render);
    input.addEventListener("blur", (event) => {
      const el = event.target;
      const fallback = parseFloat(el.defaultValue) || 0;
      let n = parseFloat(el.value);
      if (!Number.isFinite(n)) n = fallback;
      el.value = clamp(n, parseFloat(el.min), parseFloat(el.max));
      render();
    });
  });
  render();

  /* Send numbers into the application */
  $("#use-numbers").addEventListener("click", () => {
    const s = snapshot();
    const r = model(s);
    const message = $("#message");
    const prefix = [
      "My illustrative partnership numbers:",
      "Consultations/month: " + s.consults,
      "Attendance: " + s.attendance + "%",
      "Case acceptance: " + s.acceptance + "%",
      "Average case value: " + gbp.format(s.caseValue),
      "Assumed Smilyn fee: " + s.feeRate + "%",
      "Estimated started cases: " + whole.format(r.started) + "/month",
      "Estimated practice revenue: " + gbp.format(r.net) + "/month",
      "",
      "My questions:"
    ].join("\n");
    message.value = message.value.trim() ? prefix + "\n" + message.value.trim() : prefix;
    $("#apply").scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => $("#name").focus({ preventScroll: true }), 600);
  });

  /* Illustrative review filters */
  const chips = $$(".filter-chip");
  const reviewCards = $$(".review-card");
  let activeTransition = null;
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const filter = chip.dataset.filter;
      chips.forEach((other) => {
        const active = other === chip;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });
      const applyFilter = () => {
        reviewCards.forEach((card) => {
          card.hidden = filter !== "all" && !card.dataset.tags.split(" ").includes(filter);
        });
      };
      if (document.startViewTransition && !reducedMotion) {
        if (activeTransition && typeof activeTransition.skipTransition === "function") activeTransition.skipTransition();
        activeTransition = document.startViewTransition(applyFilter);
        ["ready", "updateCallbackDone", "finished"].forEach((name) => {
          const promise = activeTransition[name];
          if (promise && typeof promise.catch === "function") promise.catch(() => {});
        });
      } else {
        applyFilter();
      }
    });
  });

  /* Case-study chapter tabs */
  const caseTabs = $$(".case-tab");
  const casePanels = $$(".case-panel");
  const caseRows = $$(".case-bar-row");
  const caseCopy = {
    challenge: ["184", "Enquiries in one illustrative month"],
    changed: ["72", "Consultations booked into practice capacity"],
    outcome: ["31", "Treatments started — the only cases invoiced"]
  };
  function activateCase(tab) {
    const key = tab.dataset.case;
    caseTabs.forEach((other) => {
      const active = other === tab;
      other.classList.toggle("is-active", active);
      other.setAttribute("aria-selected", String(active));
      other.tabIndex = active ? 0 : -1;
    });
    casePanels.forEach((panel) => {
      const active = panel.id === "case-panel-" + key;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
    caseRows.forEach((row) => row.classList.toggle("is-active", row.dataset.bar === key));
    $("#case-figure-num").textContent = caseCopy[key][0];
    $("#case-figure-label").textContent = caseCopy[key][1];
  }
  caseTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateCase(tab));
    tab.addEventListener("keydown", (event) => {
      let next = null;
      if (event.key === "ArrowRight") next = caseTabs[(index + 1) % caseTabs.length];
      if (event.key === "ArrowLeft") next = caseTabs[(index - 1 + caseTabs.length) % caseTabs.length];
      if (event.key === "Home") next = caseTabs[0];
      if (event.key === "End") next = caseTabs[caseTabs.length - 1];
      if (next) {
        event.preventDefault();
        activateCase(next);
        next.focus();
      }
    });
  });

  /* Application form */
  const form = $("#apply-form");
  const status = $("#form-status");
  const required = $$("[required]", form);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalid = null;
    required.forEach((field) => {
      const invalid = !field.checkValidity();
      field.setAttribute("aria-invalid", String(invalid));
      if (invalid && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) {
      status.textContent = "A few details are missing — check the highlighted fields.";
      firstInvalid.focus();
      return;
    }
    /* Demo behaviour: connect this to your CRM or form endpoint before launch. */
    const name = $("#name").value.trim().split(/\s+/)[0];
    status.textContent = "Thanks, " + name + ". We'll be in touch within two working days.";
    form.reset();
  });
  required.forEach((field) => field.addEventListener("input", () => field.removeAttribute("aria-invalid")));

  /* Hero animated ad is driven by the synchronised hero journey above. */

  /* Retired hero-card enquiry dialog. Kept out of the runtime after the approved diary-only hero change. */
  if (false) {
  const enquiryModal = $("#enquiry-modal");
  const enquiryDialog = $(".enquiry-dialog", enquiryModal);
  const enquiryForm = $("#enquiry-form");
  const enquiryStatus = $("#enquiry-status");
  const contextCopy = {
    lead: "New patient enquiries",
    booked: "Consultation-ready patients",
    deposit: "Fees on started treatment"
  };
  let lastFocusedCard = null;

  const dialogFocusables = () => $$(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
    enquiryDialog
  ).filter((el) => el.offsetParent !== null);

  const openEnquiry = (card) => {
    lastFocusedCard = card;
    $("#enquiry-context").textContent = contextCopy[card.dataset.formContext] || "New patient enquiries";
    enquiryStatus.textContent = "";
    enquiryForm.reset();
    $$("[aria-invalid]", enquiryForm).forEach((el) => el.removeAttribute("aria-invalid"));
    enquiryModal.hidden = false;
    modalOpen = true;
    document.body.classList.add("modal-open");
    pauseHeroJourney();
    card.classList.add("is-selected");
    /* Let the hidden -> visible state paint before the enter transition. */
    requestAnimationFrame(() => {
      enquiryModal.classList.add("is-open");
      const first = dialogFocusables()[0];
      if (first) first.focus();
    });
  };

  const closeEnquiry = () => {
    if (!modalOpen) return;
    enquiryModal.classList.remove("is-open");
    modalOpen = false;
    document.body.classList.remove("modal-open");
    const card = lastFocusedCard;
    lastFocusedCard = null;
    if (card) {
      card.classList.remove("is-selected");
      const restore = () => { if (!modalOpen) card.focus(); };
      if (reducedMotion) restore(); else window.setTimeout(restore, 160);
    }
    resumeHeroJourney();
    window.setTimeout(() => {
      if (!modalOpen) enquiryModal.hidden = true;
    }, reducedMotion ? 0 : 200);
  };

  $$(".float-card[data-form-context]").forEach((card) => {
    card.addEventListener("click", () => openEnquiry(card));
  });
  $$("[data-close-modal]", enquiryModal).forEach((el) => el.addEventListener("click", closeEnquiry));

  enquiryModal.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeEnquiry();
      return;
    }
    if (event.key !== "Tab") return;
    const items = dialogFocusables();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  const modalRequired = $$("[required]", enquiryForm);
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalid = null;
    modalRequired.forEach((field) => {
      const invalid = !field.checkValidity();
      field.setAttribute("aria-invalid", String(invalid));
      if (invalid && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) {
      enquiryStatus.textContent = "A few details are missing — check the highlighted fields.";
      firstInvalid.focus();
      return;
    }
    /* Demo behaviour: connect this to your CRM or form endpoint before launch. */
    const name = enquiryForm.querySelector('[name="name"]').value.trim().split(/\s+/)[0];
    enquiryStatus.textContent = "Thanks, " + name + ". This is a demo form — connect it to your CRM before launch.";
    enquiryForm.reset();
  });
  modalRequired.forEach((field) => field.addEventListener("input", () => field.removeAttribute("aria-invalid")));

  }

  $("#year").textContent = String(new Date().getFullYear());
})();
