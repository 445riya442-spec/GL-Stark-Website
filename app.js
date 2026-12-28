(() => {
  "use strict";
  const config = window.STUDIO_CONFIG || {};
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email || "") ? config.email : "";
  const phone = /^\d{8,15}$/.test(config.whatsapp || "") ? config.whatsapp : "";
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#navigation");
  function closeMenu() { menu.setAttribute("aria-expanded", "false"); nav.classList.remove("open"); }
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open)); nav.classList.toggle("open", open);
  });
  nav.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
  document.querySelector("#year").textContent = new Date().getFullYear();
  const interest = document.querySelector("#interest");
  document.querySelectorAll("[data-service], [data-package]").forEach(link => {
    link.addEventListener("click", () => { interest.value = link.dataset.service || link.dataset.package; });
  });
  const hint = document.querySelector("#contact-hint");
  hint.textContent = email || phone ? "Choose a contact option to continue." : "Contact details will appear here once the studio adds them.";
  document.querySelector("#whatsapp").addEventListener("click", () => {
    if (phone) window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent("Hello GL Stark Digital Services, I would like to discuss a project."), "_blank", "noopener,noreferrer");
    else { hint.textContent = "WhatsApp is not configured yet. You can prepare an enquiry using the form."; document.querySelector("#name").focus(); }
  });
  let prepared = "";
  const status = document.querySelector("#form-status");
  const save = document.querySelector("#save-enquiry");
  document.querySelector("#enquiry").addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    prepared = "Name: " + data.get("name") + "\nInterest: " + (data.get("interest") || "Not specified") + "\nProject: " + data.get("message");
    if (email) {
      window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent("Project enquiry") + "&body=" + encodeURIComponent(prepared);
      status.textContent = "Your email app should open with the enquiry. Please send it there.";
    } else {
      status.textContent = "Enquiry prepared. Download it as a text file. Email is not configured yet.";
    }
    save.hidden = false;
  });
  save.addEventListener("click", () => {
    if (!prepared) return;
    const url = URL.createObjectURL(new Blob([prepared], {type:"text/plain;charset=utf-8"}));
    const a = document.createElement("a"); a.href = url; a.download = "project-enquiry.txt"; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  const projects = {
    web: ["Business website concept", "An illustrative responsive business site with a clear service overview and enquiry path. This is a design concept, not a completed client project."],
    sheet: ["Reporting dashboard concept", "An illustrative spreadsheet reporting workflow with a structured data table and summary chart. This is a concept for discussion."]
  };
  const dialog = document.querySelector("#project-dialog");
  document.querySelectorAll("[data-project]").forEach(button => button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    if (!project) return;
    document.querySelector("#dialog-title").textContent = project[0];
    document.querySelector("#dialog-description").textContent = project[1];
    dialog.showModal();
  }));
  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  document.querySelector("#dialog-contact").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
})();

