const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
      toggle.focus();
    }
  });
}

const form = document.querySelector("#contact-form");
const note = document.querySelector("#form-note");
const submit = form?.querySelector('button[type="submit"]');

if (form && note && submit) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    if (String(data.get("website") || "").trim()) return;
    data.delete("website");

    const files = data.getAll("attachments").filter(file => file instanceof File && file.size > 0);
    if (files.length > 5) {
      note.textContent = "Please attach no more than 5 files.";
      note.style.color = "#ff9ba2";
      return;
    }
    if (files.some(file => file.size > 10 * 1024 * 1024)) {
      note.textContent = "Each file must be 10 MB or smaller.";
      note.style.color = "#ff9ba2";
      return;
    }

    submit.disabled = true;
    submit.textContent = "Sending your enquiry…";
    note.textContent = "Submitting securely. Please keep this page open.";

    try {
      const response = await fetch("https://ibcceyycauuguzbrcamk.supabase.co/functions/v1/submit-kuznets-inquiry", {
        method: "POST",
        body: data
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.error || "Submission failed.");
      form.reset();
      note.textContent = "Thank you. Your enquiry and files have been received securely. We’ll be in touch by email.";
      note.style.color = "#c8f169";
    } catch (error) {
      note.textContent = error.message || "Could not send your enquiry. Please email fleyteam52@gmail.com directly.";
      note.style.color = "#ff9ba2";
    } finally {
      submit.disabled = false;
      submit.innerHTML = 'Send your project enquiry <b>↗</b>';
    }
  });
}

// Reveal content gently as it enters the viewport.
const motionTargets = document.querySelectorAll(
  ".section-label, .intro-grid, .services-heading, .service-card, .scope-note, .work-heading, .work-card, .process-heading, .step, .faq-grid, .faq-list details, .investment-heading, .package-card, .fit-heading, .fit-card, .fit-bottom, .project-start-heading, .starter-card, .starter-note, .contact-grid"
);

if (motionTargets.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  motionTargets.forEach((element, index) => {
    element.classList.add("motion-item");
    if (element.matches(".service-card, .package-card, .fit-card, .starter-card, .step, .faq-list details")) {
      element.style.transitionDelay = `${(index % 4) * 70}ms`;
    }
  });

  const motionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  motionTargets.forEach(element => motionObserver.observe(element));
}
