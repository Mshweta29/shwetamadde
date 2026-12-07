// Contact Form

const form = document.getElementById("contactForm");
const topicInputs = form.querySelectorAll('input[name="topic"]');
const submitBtn = document.getElementById("submitBtn");

const previewFrom = document.getElementById("previewFrom");
const previewTopic = document.getElementById("previewTopic");
const previewMessage = document.getElementById("previewMessage");
const charCount = document.getElementById("charCount");
const stamp = document.getElementById("stamp");
const progress = document.getElementById("progress");
const progressBar = document.getElementById("progressBar");

const formError = document.getElementById("formError");
const formSuccess = document.getElementById("formSuccess");
const successText = document.getElementById("successText");
const newMessageBtn = document.getElementById("newMessageBtn");

// Paste a Formspree link here if you want messages in your inbox.
// If it is empty, the visitor's email app opens instead.
const formEndpoint = "";
const myEmail = "shwetamadde.dev@gmail.com";

const fields = ["name", "email", "topic", "message"];

// Errors only show for fields the visitor has already touched
const visited = {
  name: false,
  email: false,
  topic: false,
  message: false
};

// Validation

function checkName(value) {
  value = value.trim();

  if (value === "") return "Please tell me your name.";
  if (value.length < 2) return "Name is too short.";
  if (!/^[\p{L}][\p{L}\s.'-]*$/u.test(value)) return "Name can only have letters and spaces.";

  return "";
}

function checkEmail(value) {
  value = value.trim();

  if (value === "") return "I need an email so I can reply.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return "This email doesn't look right (try name@example.com).";

  return "";
}

function checkTopic(value) {
  if (value === "") return "Please pick one option.";

  return "";
}

function checkMessage(value) {
  value = value.trim();

  if (value === "") return "Please write a few lines about your project.";
  if (value.length < 20) return "Add a little more detail (" + (20 - value.length) + " more characters).";

  return "";
}

const checkers = {
  name: checkName,
  email: checkEmail,
  topic: checkTopic,
  message: checkMessage
};

function getTopic() {
  const selected = form.querySelector('input[name="topic"]:checked');
  return selected ? selected.value : "";
}

function getValue(field) {
  if (field === "topic") return getTopic();
  return form.elements[field].value;
}

// Update Preview, Errors And Progress

function setPreview(element, text, placeholder) {
  element.textContent = text || placeholder;
  element.classList.toggle("empty", text === "");
}

function updateForm() {
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();

  const from = name || email ? (name || "your name") + " <" + (email || "your email") + ">" : "";

  setPreview(previewFrom, from, "your name <your email>");
  setPreview(previewTopic, getTopic(), "pick a topic");
  setPreview(previewMessage, message, "Your message will show here as you type...");

  charCount.textContent = form.elements.message.value.length + " / 500";

  let validCount = 0;

  fields.forEach(function (field) {
    const error = checkers[field](getValue(field));
    const hasError = visited[field] && error !== "";

    const group = document.getElementById(field + "Group");
    const errorText = document.getElementById(field + "Error");
    const checkItem = document.querySelector('[data-check="' + field + '"]');

    if (error === "") validCount++;

    group.classList.toggle("valid", visited[field] && error === "");
    group.classList.toggle("invalid", hasError);
    errorText.textContent = visited[field] ? error : "";

    checkItem.classList.toggle("done", error === "");
    checkItem.classList.toggle("wrong", hasError);

    if (field !== "topic") {
      form.elements[field].setAttribute("aria-invalid", hasError);
    }
  });

  progressBar.style.width = (validCount / fields.length) * 100 + "%";
  progress.setAttribute("aria-valuenow", validCount);

  const isReady = validCount === fields.length;
  stamp.textContent = isReady ? "READY" : "DRAFT";
  stamp.classList.toggle("ready", isReady);
}

// Events

["name", "email", "message"].forEach(function (field) {
  const input = form.elements[field];

  input.addEventListener("input", updateForm);

  input.addEventListener("blur", function () {
    visited[field] = true;
    updateForm();
  });
});

topicInputs.forEach(function (radio) {
  radio.addEventListener("change", function () {
    visited.topic = true;
    updateForm();
  });
});

// Submit

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  formError.hidden = true;

  // Bots fill the hidden field, so we stop here if it has anything in it
  if (form.elements.website.value !== "") return;

  fields.forEach(function (field) {
    visited[field] = true;
  });
  updateForm();

  const firstError = fields.find(function (field) {
    return checkers[field](getValue(field)) !== "";
  });

  if (firstError) {
    if (firstError === "topic") {
      topicInputs[0].focus();
    } else {
      form.elements[firstError].focus();
    }
    return;
  }

  const data = {
    name: form.elements.name.value.trim(),
    email: form.elements.email.value.trim(),
    topic: getTopic(),
    message: form.elements.message.value.trim()
  };

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";

  try {
    if (formEndpoint) {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(data)
      });

      if (!response.ok) throw new Error("Request failed");

      successText.textContent = "Thanks! I've received your brief and will reply by email soon.";
    } else {
      const subject = encodeURIComponent("Portfolio: " + data.topic + " - " + data.name);
      const body = encodeURIComponent(data.message + "\n\n" + data.name + "\n" + data.email);

      window.location.href = "mailto:" + myEmail + "?subject=" + subject + "&body=" + body;

      successText.textContent = "Thanks! Your email app should open with the message filled in. Just hit send.";
    }

    form.hidden = true;
    formSuccess.hidden = false;
  } catch (error) {
    formError.textContent = "Something went wrong. Please email me directly at " + myEmail;
    formError.hidden = false;
  }

  submitBtn.disabled = false;
  submitBtn.textContent = "Send brief →";
});

// Write Another Message

newMessageBtn.addEventListener("click", function () {
  form.reset();

  fields.forEach(function (field) {
    visited[field] = false;
  });

  formSuccess.hidden = true;
  form.hidden = false;
  updateForm();
  form.elements.name.focus();
});

updateForm();
