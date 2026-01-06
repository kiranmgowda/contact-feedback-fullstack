// ================= CONTACT FORM =================
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  const btn = document.getElementById("submitBtn");
  const btnText = document.getElementById("btnText");
  const spinner = document.getElementById("spinner");
  const alertBox = document.getElementById("alertBox");
  const messageField = document.getElementById("message");
  const charCount = document.getElementById("charCount");
  const toggleTheme = document.getElementById("toggleTheme");

  messageField.addEventListener("input", () => {
    charCount.textContent = `${200 - messageField.value.length} characters remaining`;
  });

  toggleTheme.addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = messageField.value.trim();

    if (!name || !email || !message) {
      showAlert("All fields are required", "error", alertBox);
      return;
    }

    btn.disabled = true;
    btnText.textContent = "Sending...";
    spinner.style.display = "inline-block";

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message })
      });

      const data = await res.json();
      showAlert(data.message, "success", alertBox);
      contactForm.reset();
    } catch {
      showAlert("Something went wrong", "error", alertBox);
    }

    btn.disabled = false;
    btnText.textContent = "Send Message";
    spinner.style.display = "none";
  });
}

// ================= FEEDBACK FORM =================
const feedbackForm = document.getElementById("feedbackForm");

if (feedbackForm) {
  const feedbackAlert = document.getElementById("feedbackAlert");

  feedbackForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("fbName").value.trim();
    const rating = Number(document.getElementById("rating").value);
    const feedback = document.getElementById("feedbackText").value.trim();

    if (!rating || !feedback) {
      showAlert("Please fill required fields", "error", feedbackAlert);
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name || "Anonymous",
          rating,
          feedback
        })
      });

      const data = await res.json();
      showAlert(data.message, "success", feedbackAlert);
      feedbackForm.reset();
    } catch {
      showAlert("Failed to submit feedback", "error", feedbackAlert);
    }
  });
}

// ================= HELPER =================
function showAlert(msg, type, element) {
  element.textContent = msg;
  element.className = type;
  setTimeout(() => {
    element.textContent = "";
  }, 3000);
}
