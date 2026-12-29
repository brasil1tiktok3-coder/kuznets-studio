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

  const body = fields
    .map(([label, value]) => `${label}:\n${String(value || "Not provided").trim()}`)
    .join("\n\n");

  const subject = "New KUZNETS website project enquiry";
  const mailto = `mailto:fleyteam52@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  window.location.href = mailto;
}

if (form && note && submit) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    if (formData.get("_honey")) return;

    note.textContent = "Your email app should open with the project details filled in. Review the message and press Send to complete your enquiry.";
    submit.textContent = "Opening your email app…";
    submit.disabled = true;

    openEmailDraft(formData);

    window.setTimeout(() => {
      submit.textContent = "Open email draft ↗";
      submit.disabled = false;
    }, 1800);
  });
}
