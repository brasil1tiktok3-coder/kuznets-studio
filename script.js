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

function openEmailDraft(formData) {
  const fields = [
    ["Name", formData.get("name")],
    ["Email", formData.get("email")],
    ["Business / project", formData.get("project")],
    ["Project type", formData.get("project_type")],
    ["Approximate budget", formData.get("budget")],
    ["Project details", formData.get("message")]
  ];
  const body = fields.map(([label, value]) => `${label}:\n${value || "Not provided"}`).join("\n\n");
  const subject = "New KUZNETS website project enquiry";
  window.location.href = `mailto:fleyteam52@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

if (form && note && submit) {
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    if (formData.get("_honey")) return;

    submit.disabled = true;
    submit.textContent = "Sending brief…";
    note.textContent = "Sending your project brief. If automatic delivery is unavailable, your email app will open.";

    try {
      const response = await fetch("https://formsubmit.co/ajax/fleyteam52@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData)),
        signal: AbortSignal.timeout(12000)
      });
      const result = await response.json();
      if (!response.ok || !(result.success === true || result.success === "true")) {
        throw new Error(result.message || "Automatic delivery unavailable");
      }
      form.reset();
      note.textContent = "Your project brief was accepted for delivery. Thank you — we’ll review it and reply by email.";
      submit.textContent = "Brief sent ✓";
      submit.disabled = false;
    } catch (error) {
      note.textContent = "Opening your email app with the brief prepared. Press Send there to complete delivery.";
      submit.textContent = "Open email draft ↗";
      submit.disabled = false;
      openEmailDraft(formData);
    }
  });
}
