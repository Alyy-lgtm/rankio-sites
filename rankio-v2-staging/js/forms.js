"use strict";
(() => {
const recipient = "hello@rankio.agency";
function createMailto(subject, body) {
return (`mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
}
function setStatus(form, message, type = "") {
const status = form.querySelector("[data-form-status]");
if (!status) return;
status.textContent = message;
status.className = `form-status ${type}`.trim();
}
function handleForm(form, buildSubject, buildBody) {
form.addEventListener("submit", (event) => {
event.preventDefault();
if (!form.checkValidity()) {
form.reportValidity();
return;
}
const data = new FormData(form);
const subject = buildSubject(data);
const body = buildBody(data);
const mailto = createMailto(subject, body);
setStatus(form, "Opening your email application. Your request is not sent until you press Send.", "success");
window.location.href = mailto;
});
}
const auditForm = document.querySelector("[data-audit-form]");
if (auditForm) {
handleForm(
auditForm,
(data) => `Free audit request — ${data.get("name") || "New enquiry"}`,
(data) => [
`Name: ${data.get("name") || ""}`,
`Work email: ${data.get("email") || ""}`,
`Website: ${data.get("website") || ""}`,
`Service interest: ${data.get("service") || ""}`,
`Monthly budget: ${data.get("budget") || ""}`,
"",
"Please include any additional context in your reply."
].join("\n")
);
}
const newsletterForm = document.querySelector("[data-newsletter-form]");
if (newsletterForm) {
handleForm(
newsletterForm,
() => "Newsletter subscription request",
(data) => [
`Please subscribe this email address to the RANKIO newsletter: ${data.get("email") || ""}`,
"",
"Name (optional): " + (data.get("name") || "")
].join("\n")
);
}
const websiteField = document.querySelector("#audit-website");
if (websiteField) {
websiteField.addEventListener("input", () => {
let value = websiteField.value.trim();
if (!value) {
websiteField.setCustomValidity("");
return;
}
if (!/^https?:\/\//i.test(value)) {
websiteField.setCustomValidity("Enter a complete website address, starting with https://");
return;
}
try {
new URL(value);
websiteField.setCustomValidity("");
} catch {
websiteField.setCustomValidity("Enter a valid website address.");
}
});
}
})();
