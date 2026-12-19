// S&S Mobile Mechanics — site interactions
(function () {
  "use strict";

  var PHONE = "+17069880585";
  var header = document.getElementById("siteHeader");
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Header shadow on scroll
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Service links pre-fill the issue field
  var issueField = document.getElementById("issue");
  document.querySelectorAll("[data-service]").forEach(function (link) {
    link.addEventListener("click", function () {
      if (!issueField || issueField.value.trim()) return;
      issueField.value = "Service needed: " + link.getAttribute("data-service") + ". ";
    });
  });

  // Quote form
  var form = document.getElementById("quoteForm");
  if (!form) return;
  var formBody = document.getElementById("formBody");
  var formSuccess = document.getElementById("formSuccess");
  var summary = document.getElementById("requestSummary");
  var smsLink = document.getElementById("smsLink");
  var editBtn = document.getElementById("editRequest");

  var fields = [
    { id: "name", label: "Name", msg: "Please enter your name." },
    { id: "phone", label: "Phone", msg: "Please enter a phone number we can call or text.", validate: validPhone },
    { id: "vehicle", label: "Vehicle", msg: "Please enter your vehicle year, make and model." },
    { id: "location", label: "Location", msg: "Please enter your city or roadside location." },
    { id: "issue", label: "Issue", msg: "Please describe the issue." }
  ];

  function validPhone(value) {
    var digits = value.replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 11;
  }

  function setError(field, message) {
    var input = document.getElementById(field.id);
    var error = document.getElementById(field.id + "Error");
    var wrap = input.closest(".field");
    if (error) error.textContent = message || "";
    if (wrap) wrap.classList.toggle("has-error", Boolean(message));
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  fields.forEach(function (field) {
    var input = document.getElementById(field.id);
    if (!input) return;
    input.addEventListener("input", function () {
      if (input.closest(".field").classList.contains("has-error")) setError(field, "");
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var firstBad = null;
    var data = {};

    fields.forEach(function (field) {
      var input = document.getElementById(field.id);
      var value = input.value.trim();
      var bad = !value || (field.validate && !field.validate(value));
      setError(field, bad ? field.msg : "");
      if (bad && !firstBad) firstBad = input;
      data[field.id] = value;
    });

    if (firstBad) {
      firstBad.focus();
      return;
    }

    summary.innerHTML = "";
    fields.forEach(function (field) {
      var row = document.createElement("div");
      var dt = document.createElement("dt");
      var dd = document.createElement("dd");
      dt.textContent = field.label;
      dd.textContent = data[field.id];
      row.appendChild(dt);
      row.appendChild(dd);
      summary.appendChild(row);
    });

    var body =
      "Hi S&S Mobile Mechanics, I need a quote.\n" +
      "Name: " + data.name + "\n" +
      "Phone: " + data.phone + "\n" +
      "Vehicle: " + data.vehicle + "\n" +
      "Location: " + data.location + "\n" +
      "Issue: " + data.issue;
    smsLink.href = "sms:" + PHONE + "?body=" + encodeURIComponent(body);

    formBody.hidden = true;
    formSuccess.hidden = false;
    formSuccess.focus();
  });

  if (editBtn) {
    editBtn.addEventListener("click", function () {
      formSuccess.hidden = true;
      formBody.hidden = false;
      var nameInput = document.getElementById("name");
      if (nameInput) nameInput.focus();
    });
  }
})();
