/**
 * Tasty Bakes — Reactive Custom Order Inquiry Controller
 * Preserves EmailJS service ('service_s2ekc4s') and template ('template_uhxb6uj')
 * while adding URL prefill, interactive chips, live validation, and inline feedback.
 */

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("orderForm");
  if (!form) return;

  const submitBtn = document.getElementById("submitOrderBtn");
  const submitLabel = submitBtn ? submitBtn.querySelector(".submit-btn-label") : null;
  const errorBanner = document.getElementById("formErrorBanner");
  const errorText = document.getElementById("formErrorText");
  const confirmationEl = document.getElementById("orderConfirmation");
  const confirmationMsg = document.getElementById("confirmationMessage");
  const submitAnotherBtn = document.getElementById("submitAnotherBtn");
  const orderTypeInput = document.getElementById("orderType");
  const chipButtons = document.querySelectorAll("#orderTypeChips .choice-chip");
  const flavourInput = document.getElementById("flavour");
  const quickPickButtons = document.querySelectorAll(".quick-pick-btn");
  const dueDateInput = document.getElementById("dueDate");
  const descriptionInput = document.getElementById("description");
  const prefillBanner = document.getElementById("prefillBanner");
  const prefillBannerText = document.getElementById("prefillBannerText");
  const prefillClearBtn = document.getElementById("prefillClearBtn");

  const CATEGORY_MAP = {
    cakes: "Custom Cake",
    cupcakes: "Cupcakes",
    cookies: "Decorated Cookies",
    more: "Specialty Treats",
  };

  /* 1. Enforce minimum date (today) on date picker */
  if (dueDateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    dueDateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  /* 2. Interactive Order Type Chips */
  function selectOrderType(typeLabel) {
    if (!orderTypeInput) return;
    orderTypeInput.value = typeLabel;
    chipButtons.forEach((btn) => {
      const isMatch = btn.dataset.orderType === typeLabel;
      btn.classList.toggle("is-selected", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });
  }

  chipButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectOrderType(btn.dataset.orderType || "Custom Cake");
    });
  });

  /* 3. Flavour Quick-Pick Pills */
  quickPickButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!flavourInput) return;
      flavourInput.value = btn.dataset.flavour || btn.textContent.trim();
      clearFieldError("flavour");
      flavourInput.focus();
    });
  });

  /* 4. Prefill from URL Query Parameters (?category=...&item=...&flavour=...) */
  const params = new URLSearchParams(window.location.search);
  const queryCategory = (params.get("category") || "").toLowerCase();
  const queryItem = params.get("item") || "";
  const queryFlavour = params.get("flavour") || "";

  if (queryCategory && CATEGORY_MAP[queryCategory]) {
    selectOrderType(CATEGORY_MAP[queryCategory]);
  }
  if (queryFlavour && flavourInput) {
    flavourInput.value = queryFlavour;
  }
  if (queryItem && descriptionInput) {
    descriptionInput.value = `Inspired by: ${queryItem}.\n`;
  }

  if ((queryItem || queryFlavour || CATEGORY_MAP[queryCategory]) && prefillBanner && prefillBannerText) {
    const summaryParts = [];
    if (queryItem) summaryParts.push(`style "${queryItem}"`);
    else if (CATEGORY_MAP[queryCategory]) summaryParts.push(CATEGORY_MAP[queryCategory]);
    if (queryFlavour) summaryParts.push(`flavour "${queryFlavour}"`);

    prefillBannerText.textContent = `Pre-filled for ${summaryParts.join(" — ")}. Feel free to customize any details below.`;
    prefillBanner.hidden = false;
  }

  if (prefillClearBtn) {
    prefillClearBtn.addEventListener("click", () => {
      form.reset();
      selectOrderType("Custom Cake");
      if (prefillBanner) prefillBanner.hidden = true;
      if (window.history && window.history.replaceState) {
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    });
  }

  /* 5. Accessible Field Validation */
  const requiredFields = [
    { id: "fullName", label: "Please enter your full name." },
    { id: "email", label: "Please enter a valid email address." },
    { id: "occasion", label: "Please tell us what you're celebrating." },
    { id: "servings", label: "Please enter an approximate serving count." },
    { id: "dueDate", label: "Please choose your target pickup date." },
    { id: "budget", label: "Please provide an estimated budget." },
    { id: "flavour", label: "Please enter or pick a preferred flavour." },
    { id: "description", label: "Please add a brief description of your order." },
  ];

  function setFieldError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errEl = document.getElementById(`error-${fieldId}`);
    if (input) input.classList.add("is-invalid");
    if (errEl) errEl.textContent = message;
  }

  function clearFieldError(fieldId) {
    const input = document.getElementById(fieldId);
    const errEl = document.getElementById(`error-${fieldId}`);
    if (input) input.classList.remove("is-invalid");
    if (errEl) errEl.textContent = "";
  }

  requiredFields.forEach(({ id }) => {
    const input = document.getElementById(id);
    if (!input) return;
    input.addEventListener("input", () => clearFieldError(id));
    input.addEventListener("change", () => clearFieldError(id));
  });

  function validateForm() {
    let firstInvalid = null;

    requiredFields.forEach(({ id, label }) => {
      clearFieldError(id);
      const input = document.getElementById(id);
      if (!input) return;
      const value = input.value.trim();

      if (!value) {
        setFieldError(id, label);
        if (!firstInvalid) firstInvalid = input;
        return;
      }

      if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        setFieldError(id, "Please enter a valid email address (e.g., name@example.com).");
        if (!firstInvalid) firstInvalid = input;
      }

      if (id === "dueDate" && input.min && value < input.min) {
        setFieldError(id, "Please select today or a future date.");
        if (!firstInvalid) firstInvalid = input;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  /* 6. Submit Handler (EmailJS Integration) */
  function setSubmitting(isLoading) {
    if (!submitBtn) return;
    submitBtn.disabled = isLoading;
    if (submitLabel) {
      submitLabel.textContent = isLoading ? "Sending Inquiry..." : "Submit Inquiry";
    }
  }

  function showFormError(htmlMessage) {
    if (!errorBanner || !errorText) return;
    errorText.innerHTML = htmlMessage;
    errorBanner.hidden = false;
  }

  function hideFormError() {
    if (errorBanner) errorBanner.hidden = true;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    hideFormError();

    if (!validateForm()) return;

    const formData = new FormData(form);
    const selectedType = formData.get("orderType") || "Custom Cake";
    const inspoLink = (formData.get("inspoLink") || "").trim();
    const rawComments = (formData.get("comments") || "").trim();

    const extraNotes = [];
    if (selectedType) extraNotes.push(`Order Type: ${selectedType}`);
    if (inspoLink) extraNotes.push(`Inspiration Link: ${inspoLink}`);
    if (rawComments) extraNotes.push(rawComments);

    const templateParams = {
      fullName: (formData.get("fullName") || "").trim(),
      email: (formData.get("email") || "").trim(),
      occasion: (formData.get("occasion") || "").trim(),
      servings: (formData.get("servings") || "").trim(),
      dueDate: (formData.get("dueDate") || "").trim(),
      flavour: (formData.get("flavour") || "").trim(),
      budget: (formData.get("budget") || "").trim(),
      message: (formData.get("message") || "").trim() || "None specified",
      description: (formData.get("description") || "").trim(),
      comments: extraNotes.join("\n") || "None",
    };

    if (!window.emailjs) {
      showFormError(
        'Our email service could not load right now. Please email us directly at <a href="mailto:tastybakes@gmail.com">tastybakes@gmail.com</a> or message <a href="https://www.instagram.com/tastybakes.ca/" target="_blank" rel="noopener noreferrer">@tastybakes.ca</a>.'
      );
      return;
    }

    setSubmitting(true);

    window.emailjs
      .send("service_s2ekc4s", "template_uhxb6uj", templateParams)
      .then(function () {
        setSubmitting(false);
        form.hidden = true;
        if (prefillBanner) prefillBanner.hidden = true;
        if (confirmationMsg) {
          confirmationMsg.textContent = `Thank you, ${templateParams.fullName}! Your ${selectedType.toLowerCase()} inquiry for ${templateParams.dueDate} has been sent. Mehar will reply to ${templateParams.email} within 1 to 4 business days.`;
        }
        if (confirmationEl) {
          confirmationEl.hidden = false;
          confirmationEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        form.reset();
        selectOrderType("Custom Cake");
      })
      .catch(function (error) {
        console.error("EmailJS Error:", error);
        setSubmitting(false);
        showFormError(
          'We ran into an issue sending your inquiry. Please try again in a moment, or reach out directly at <a href="mailto:tastybakes@gmail.com">tastybakes@gmail.com</a> or <a href="https://www.instagram.com/tastybakes.ca/" target="_blank" rel="noopener noreferrer">@tastybakes.ca</a>.'
        );
      });
  });

  if (submitAnotherBtn) {
    submitAnotherBtn.addEventListener("click", () => {
      if (confirmationEl) confirmationEl.hidden = true;
      form.hidden = false;
      hideFormError();
      const firstInput = document.getElementById("fullName");
      if (firstInput) firstInput.focus();
    });
  }
});