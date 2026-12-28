document.querySelectorAll("form[data-book]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = (form.elements.namedItem("name").value || "").trim();
    const email = (form.elements.namedItem("email").value || "").trim();
    const goal = (form.elements.namedItem("goal").value || "").trim();
    const goalLabel = form.dataset.goalLabel || "Details";
    const subject = form.dataset.subject || "Exploratory call request";
    const body = [
      "Name: " + name,
      "Work email: " + email,
      goalLabel + ": " + goal,
      "",
      "I would like to book a call."
    ].join("\n");
    const mailto = "mailto:advancediot@pm.me?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    const confirm = form.querySelector(".confirm");
    if (confirm) {
      confirm.hidden = false;
      confirm.textContent = "Thanks, " + name + ". A draft email to advancediot@pm.me is ready with your work email (" + email + ") and your note: " + (goal || "no extra details added") + ". If your email app did not open, send those details to advancediot@pm.me.";
    }
    window.location.href = mailto;
  });
});
