document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile menu toggle
  const menuToggle = document.getElementById("mobileMenuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isHidden = mobileDrawer.hasAttribute("hidden");
      if (isHidden) {
        mobileDrawer.removeAttribute("hidden");
        menuToggle.setAttribute("aria-expanded", "true");
      } else {
        mobileDrawer.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });

    mobileDrawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        mobileDrawer.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Booking modal elements
  const bookingModal = document.getElementById("bookingModal");
  const closeBookingModal = document.getElementById("closeBookingModal");
  const bookingForm = document.getElementById("bookingForm");
  const bookingSuccess = document.getElementById("bookingSuccess");
  const bookingSummaryText = document.getElementById("bookingSummaryText");
  const resetBookingBtn = document.getElementById("resetBookingBtn");
  const testTypeSelect = document.getElementById("testType");
  const preferredDateInput = document.getElementById("preferredDate");

  // Default date to today
  if (preferredDateInput) {
    const today = new Date().toISOString().split("T")[0];
    preferredDateInput.min = today;
    preferredDateInput.value = today;
  }

  function openBookingModal(preselectTest) {
    if (!bookingModal) return;
    if (preselectTest && testTypeSelect) {
      testTypeSelect.value = preselectTest;
    }
    bookingModal.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModals() {
    document.querySelectorAll(".modal-backdrop").forEach((modal) => {
      modal.setAttribute("hidden", "");
    });
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".open-booking-btn").forEach((btn) => {
    btn.addEventListener("click", () => openBookingModal());
  });

  if (closeBookingModal) {
    closeBookingModal.addEventListener("click", closeModals);
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("patientName").value.trim();
      const phone = document.getElementById("patientPhone").value.trim();
      const date = preferredDateInput.value;
      const test = testTypeSelect.value;
      const slot = document.getElementById("timeSlot").value;

      if (bookingSummaryText) {
        bookingSummaryText.textContent = `Thank you, ${name}. Your request for ${test} on ${date} (${slot}) with contact ${phone} is ready. Please call or confirm via our Google Business Profile to lock in your exact slot.`;
      }
      bookingForm.setAttribute("hidden", "");
      bookingSuccess.removeAttribute("hidden");
    });
  }

  if (resetBookingBtn && bookingForm && bookingSuccess) {
    resetBookingBtn.addEventListener("click", () => {
      bookingForm.reset();
      if (preferredDateInput) {
        preferredDateInput.value = new Date().toISOString().split("T")[0];
      }
      bookingSuccess.setAttribute("hidden", "");
      bookingForm.removeAttribute("hidden");
    });
  }

  // Service details modal
  const serviceDetails = {
    eeg: {
      tag: "Brain Activity Monitoring",
      title: "EEG (Routine & Long-Term Video EEG)",
      desc: "Painless, non-invasive recording of electrical brain activity using gentle surface scalp electrodes. Available in routine (30–45 min), sleep-deprived, and overnight/long-term video formats.",
      testValue: "Routine EEG",
      bullets: [
        "Wash hair thoroughly before your visit; do not apply oil, gel, or conditioner.",
        "Continue regular prescribed medications unless your neurologist advises otherwise.",
        "Completely painless and safe for infants, children, and elderly patients."
      ]
    },
    ncv: {
      tag: "Peripheral Nerve Testing",
      title: "NCV / NCS (Nerve Conduction Study)",
      desc: "Measures how fast and effectively electrical signals travel along your peripheral nerves—commonly used for numbness, tingling, sciatica, diabetic neuropathy, and carpal tunnel syndrome.",
      testValue: "NCV / NCS (Nerve Conduction Study)",
      bullets: [
        "Avoid applying lotions, oils, or creams on arms and legs on the day of testing.",
        "Wear loose, comfortable clothing so limbs can be accessed easily.",
        "Typically takes 30 to 45 minutes with immediate clinical interpretation."
      ]
    },
    emg: {
      tag: "Muscle & Neuromuscular Evaluation",
      title: "EMG (Electromyography)",
      desc: "Evaluates the electrical activity of muscles at rest and during contraction to diagnose muscle disorders, nerve root compression, and motor neuron conditions.",
      testValue: "EMG (Electromyography)",
      bullets: [
        "Inform the neurophysiologist if you take blood thinners or have a pacemaker.",
        "Keep skin clean and free of moisturizers or ointments.",
        "Performed gently by a qualified specialist with clear step-by-step guidance."
      ]
    },
    evoked: {
      tag: "Evoked Potentials & Sleep",
      title: "BERA, VEP, SSEP, RNS & Sleep Study",
      desc: "Comprehensive evoked potential and sleep diagnostics including auditory (BERA), visual (VEP), somatosensory (SSEP), repetitive nerve stimulation (RNS), and Polysomnography (PSG).",
      testValue: "BERA",
      bullets: [
        "For VEP: bring your regular prescription eyeglasses if you wear them.",
        "For BERA (especially in young children): a calm or sleeping state helps get clean readings.",
        "For Sleep Study (PSG): prior scheduling is recommended for overnight monitoring."
      ]
    }
  };

  const serviceModal = document.getElementById("serviceModal");
  const closeServiceModal = document.getElementById("closeServiceModal");
  const serviceModalTag = document.getElementById("serviceModalTag");
  const serviceModalTitle = document.getElementById("serviceModalTitle");
  const serviceModalDesc = document.getElementById("serviceModalDesc");
  const serviceModalBullets = document.getElementById("serviceModalBullets");
  const bookFromServiceBtn = document.getElementById("bookFromServiceBtn");
  let activeServiceTestValue = "";

  document.querySelectorAll("[data-open-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-open-service");
      const data = serviceDetails[key];
      if (!data || !serviceModal) return;

      serviceModalTag.textContent = data.tag;
      serviceModalTitle.textContent = data.title;
      serviceModalDesc.textContent = data.desc;
      activeServiceTestValue = data.testValue;

      serviceModalBullets.innerHTML = "";
      data.bullets.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        serviceModalBullets.appendChild(li);
      });

      serviceModal.removeAttribute("hidden");
      document.body.style.overflow = "hidden";
    });
  });

  if (closeServiceModal) {
    closeServiceModal.addEventListener("click", closeModals);
  }

  if (bookFromServiceBtn) {
    bookFromServiceBtn.addEventListener("click", () => {
      closeModals();
      openBookingModal(activeServiceTestValue);
    });
  }

  // Image lightbox modal
  const lightboxModal = document.getElementById("imageLightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeLightboxModal = document.getElementById("closeLightboxModal");

  document.querySelectorAll("[data-lightbox-src]").forEach((card) => {
    card.addEventListener("click", () => {
      if (!lightboxModal || !lightboxImg) return;
      lightboxImg.src = card.getAttribute("data-lightbox-src");
      const imgEl = card.querySelector("img");
      lightboxImg.alt = imgEl ? imgEl.alt : "Clinic image";
      if (lightboxCaption) {
        lightboxCaption.textContent = card.getAttribute("data-lightbox-caption") || "";
      }
      lightboxModal.removeAttribute("hidden");
      document.body.style.overflow = "hidden";
    });
  });

  if (closeLightboxModal) {
    closeLightboxModal.addEventListener("click", closeModals);
  }

  // Close modals on backdrop click or Escape key
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        closeModals();
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModals();
    }
  });
});
