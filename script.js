
const feedbackInput = document.getElementById("feedback");
const charCount = document.getElementById("charCount");

feedbackInput.addEventListener("input", function() {
    charCount.textContent = feedbackInput.value.length;
});

const form = document.getElementById("feedbackForm");
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const feedback = document.getElementById("feedback").value.trim();

    const message = document.getElementById("message");
    const result = document.getElementById("result");

    // Check empty fields
    if (!name || !email || !feedback) {
        message.textContent = "Please complete all fields.";
        result.hidden = true;
        return;
    }

    // Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        message.textContent = "Please enter a valid email address.";
        result.hidden = true;
        return;
    }

    // Check feedback length
    if (feedback.length < 10 || feedback.length > 500) {
        message.textContent =
            "Feedback must be between 10 and 500 characters.";
        result.hidden = true;
        return;
    }

    // Display user input safely using textContent
    document.getElementById("displayName").textContent =
        "Name: " + name;

    document.getElementById("displayEmail").textContent =
        "Email: " + email;

    document.getElementById("displayFeedback").textContent =
        "Feedback: " + feedback;

    result.hidden = false;

    message.textContent = "Feedback submitted successfully!";

    form.reset();
});
