document.querySelectorAll("form[data-enquiry]").forEach((form) => {
  const status = form.querySelector(".confirm");
  const button = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (button.disabled) return;

    const honey = form.elements.namedItem("_honey");
    if (honey && honey.value) return;

    const name = form.elements.namedItem("name").value.trim();
    const email = form.elements.namedItem("email").value.trim();
    const message = form.elements.namedItem("message").value.trim();
    const page = form.dataset.page;
    const subject = "Website enquiry – Field-to-Cloud IoT (" + page + ")";

    status.hidden = true;
    status.classList.remove("confirm-error");
    status.textContent = "";
    button.disabled = true;
    button.textContent = "Sending…";
    form.setAttribute("aria-busy", "true");

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          name: name,
          email: email,
          message: message,
          page: page,
          subject: subject,
          from_name: "Field-to-Cloud IoT",
          replyto: email,
          _honey: honey ? honey.value : ""
        }),
        signal: controller.signal
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result || !(result.success === true || result.success === "true")) {
        throw new Error("Submission failed");
      }
      status.textContent = "Thanks, " + name + " — your enquiry has been sent. We'll be in touch shortly.";
      status.hidden = false;
      form.reset();
    } catch (error) {
      const body = "Name: " + name + "\nWork email: " + email + "\n\nMessage: " + message + "\n\nPage: " + page;
      const link = document.createElement("a");
      link.href = "mailto:advancediot@pm.me?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      link.textContent = "advancediot@pm.me";
      status.textContent = "Sorry, your enquiry could not be sent. Please try again or email ";
      status.appendChild(link);
      status.appendChild(document.createTextNode("."));
      status.classList.add("confirm-error");
      status.hidden = false;
    } finally {
      clearTimeout(timeout);
      button.disabled = false;
      button.textContent = "Send enquiry";
      form.removeAttribute("aria-busy");
    }
  });
});
