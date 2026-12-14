/**
 * Secure Gmail Contact Integration (EmailJS + Optional GAS)
 * - Validates Full Name, Email Address, Subject, Message
 * - Prevents duplicate submissions
 * - Sends real email to nadinsaravanan@gmail.com via EmailJS
 * - NEVER fakes successful delivery
 */
(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const cfg = window.NADIN_CONFIG || {};

  // Populate social links from config
  const gmailLink = document.getElementById("social-gmail");
  const gmailDisplay = document.getElementById("display-gmail");
  const linkedinLink = document.getElementById("social-linkedin");
  const githubLink = document.getElementById("social-github");

  if (cfg.ownerGmailDisplay && gmailLink && gmailDisplay) {
    gmailLink.href = `mailto:${cfg.ownerGmailDisplay}`;
    gmailDisplay.textContent = cfg.ownerGmailDisplay;
  }
  if (cfg.linkedinUrl && linkedinLink) linkedinLink.href = cfg.linkedinUrl;
  if (cfg.githubUrl && githubLink) githubLink.href = cfg.githubUrl;

  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const subjectInput = document.getElementById("contact-subject");
  const messageInput = document.getElementById("contact-message");

  const submitBtn = document.getElementById("submit-btn");
  const submitContent = document.getElementById("submit-btn-content");
  const feedback = document.getElementById("form-feedback");
  const feedbackIcon = document.getElementById("feedback-icon");
  const feedbackTitle = document.getElementById("feedback-title");
  const feedbackDetail = document.getElementById("feedback-detail");

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  let isSubmitting = false;

  function setFieldError(input, errorId, msg) {
    const errEl = document.getElementById(errorId);
    const group = input.closest(".form-group");
    if (msg) {
      group.classList.add("has-error");
      if (errEl) errEl.textContent = msg;
      return false;
    }
    group.classList.remove("has-error");
    if (errEl) errEl.textContent = "";
    return true;
  }

  function validateForm() {
    const vName = setFieldError(
      nameInput,
      "error-name",
      nameInput.value.trim().length < 2 ? "Please enter your full name (min 2 characters)." : ""
    );
    const vEmail = setFieldError(
      emailInput,
      "error-email",
      !EMAIL_RE.test(emailInput.value.trim()) ? "Please enter a valid email address." : ""
    );
    const vSubject = setFieldError(
      subjectInput,
      "error-subject",
      subjectInput.value.trim().length < 3 ? "Please enter a subject (min 3 characters)." : ""
    );
    const vMsg = setFieldError(
      messageInput,
      "error-message",
      messageInput.value.trim().length < 10 ? "Please write a message (min 10 characters)." : ""
    );

    return vName && vEmail && vSubject && vMsg;
  }

  function showFeedback(isSuccess, title, detail) {
    feedback.hidden = false;
    feedback.classList.remove("is-success", "is-error");
    feedback.classList.add(isSuccess ? "is-success" : "is-error");
    feedbackIcon.innerHTML = isSuccess
      ? '<i data-lucide="check-circle-2"></i>'
      : '<i data-lucide="alert-triangle"></i>';
    feedbackTitle.textContent = title;
    feedbackDetail.textContent = detail;
    if (window.lucide) window.lucide.createIcons();
  }

  function setSendingState(isSending) {
    isSubmitting = isSending;
    submitBtn.disabled = isSending;
    submitBtn.classList.toggle("is-sending", isSending);
    submitContent.innerHTML = isSending
      ? '<span>TRANSMITTING TO GMAIL...</span>'
      : '<span>SEND MESSAGE ↗</span>';
  }

  async function sendViaEmailJS(payload) {
    const ej = cfg.emailjs || {};
    if (!ej.publicKey || !ej.serviceId || !ej.templateId) {
      throw new Error(
        "EmailJS is not configured yet. Add your EmailJS publicKey, serviceId, and templateId in js/config.js (no Gmail password needed)."
      );
    }

    const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: ej.serviceId,
        template_id: ej.templateId,
        user_id: ej.publicKey,
        template_params: {
          from_name: payload.name,
          from_email: payload.email,
          reply_to: payload.email,
          to_email: cfg.ownerGmailDisplay || "nadinsaravanan@gmail.com",
          subject: payload.subject,
          message: payload.message
        }
      })
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || `EmailJS returned status ${res.status}.`);
    }
  }

  async function sendViaGas(payload) {
    const url = (cfg.gasWebAppUrl || "").trim();
    if (!url) {
      throw new Error("Google Apps Script Web App URL is not configured in js/config.js.");
    }

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data || data.status !== "success") {
      throw new Error((data && data.message) || "Delivery rejected.");
    }
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    feedback.hidden = true;

    if (!validateForm()) {
      showFeedback(
        false,
        "MESSAGE COULD NOT BE SENT. PLEASE TRY AGAIN.",
        "Please fix the highlighted validation errors before submitting."
      );
      return;
    }

    const payload = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      subject: subjectInput.value.trim(),
      message: messageInput.value.trim()
    };

    setSendingState(true);

    try {
      if (cfg.contactProvider === "gas" && cfg.gasWebAppUrl) {
        await sendViaGas(payload);
      } else {
        await sendViaEmailJS(payload);
      }

      form.reset();
      showFeedback(
        true,
        "YOUR MESSAGE HAS BEEN SENT SUCCESSFULLY!",
        "Delivered to nadinsaravanan@gmail.com. Thank you for reaching out."
      );
    } catch (err) {
      showFeedback(
        false,
        "MESSAGE COULD NOT BE SENT. PLEASE TRY AGAIN.",
        err && err.message ? err.message : "Delivery failed. Please check EmailJS configuration or use the direct Gmail button."
      );
    } finally {
      setSendingState(false);
    }
  });
})();
