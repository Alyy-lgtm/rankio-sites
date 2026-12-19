"use strict";
(() => {
const root = document.documentElement;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const motionToggle = document.querySelector("[data-motion-toggle]");
let userPaused = false;
function setPaused(paused) {
root.classList.toggle("paused", paused);
if (motionToggle) {
motionToggle.setAttribute("aria-pressed", String(paused));
motionToggle.textContent = paused ? "Resume motion" : "Pause motion";
}
}
if (motionToggle) {
motionToggle.addEventListener("click", () => {
userPaused = !userPaused;
setPaused(userPaused);
});
}
const hero = document.querySelector("[data-hero]");
const scene = document.querySelector("[data-hero-scene]");
if (hero && scene && !reducedMotion) {
const depthElements = scene.querySelectorAll("[data-scene-depth]");
hero.addEventListener("pointermove", (event) => {
const bounds = hero.getBoundingClientRect();
const x = (event.clientX - bounds.left) / bounds.width - 0.5;
const y = (event.clientY - bounds.top) / bounds.height - 0.5;
depthElements.forEach((element) => {
const depth = Number(element.dataset.sceneDepth || 20);
element.style.transform = `translate3d(${x * depth}px, ${y * depth}px, 0)`;
});
});
hero.addEventListener("pointerleave", () => {
depthElements.forEach((element) => {
element.style.transform = "";
});
});
}
const mascot = document.querySelector("[data-mascot]");
if (mascot && !reducedMotion) {
const sceneObserver = new IntersectionObserver((entries) => {
entries.forEach((entry) => {
if (entry.isIntersecting) {
scene.classList.add("scene-active");
sceneObserver.disconnect();
}
});
}, { threshold: 0.15 });
sceneObserver.observe(mascot);
}
const revealItems = document.querySelectorAll(".reveal");
if (revealItems.length) {
const revealObserver = new IntersectionObserver((entries, observer) => {
entries.forEach((entry) => {
if (entry.isIntersecting) {
entry.target.classList.add("is-visible");
observer.unobserve(entry.target);
}
});
}, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
revealItems.forEach((item) => revealObserver.observe(item));
}
/* ============================================================
SEO DEMONSTRATION
============================================================ */
const searchData = {
online: {
query: "Best running shoes for men",
results: [
{ title: "FastFit Running", text: "Shop lightweight trainers with free delivery", position: "#1" },
{ title: "SoleMotion", text: "New season running shoes for every pace", position: "#2" }
]
},
saas: {
query: "Best project management software for small teams",
results: [
{ title: "TaskFlow", text: "Plan projects, track time and collaborate in one place", position: "#1" },
{ title: "TeamBoard", text: "Simple boards and reports for growing teams", position: "#2" }
]
},
local: {
query: "Best plumber near me open now",
results: [
{ title: "RapidFlow Plumbing", text: "Same-day callouts, fixed prices and local reviews", position: "#1" },
{ title: "CityFix Plumbing", text: "Emergency repairs and boiler servicing", position: "#2" }
]
}
};
const searchDemo = document.querySelector("[data-search-demo]");
if (searchDemo) {
const buttons = searchDemo.querySelectorAll("button");
const result = searchDemo.querySelector("[data-search-result]");
const query = searchDemo.querySelector("[data-search-query]");
let current = 0;
function renderSearch(key) {
const data = searchData[key];
if (!data) return;
query.textContent = data.query;
result.innerHTML = data.results.map((item) => `
<div class="demo-result">
<strong>${item.title}</strong>
<span>${item.text}</span>
<span class="demo-position">${item.position} · Illustrative search example</span>
</div>`).join("");
}
function animateContent(element) {
element.style.opacity = "0";
element.style.transform = "translateY(8px)";
requestAnimationFrame(() => {
element.style.transition = "opacity 320ms ease, transform 320ms ease";
element.style.opacity = "1";
element.style.transform = "translateY(0)";
});
}
buttons.forEach((button, index) => {
button.addEventListener("click", () => {
if (index === current) return;
current = index;
buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
animateContent(result);
});
}
/* ============================================================
META ADS DEMONSTRATION
============================================================ */
const creativeDemo = document.querySelector("[data-creative-demo]");
if (creativeDemo) {
const buttons = creativeDemo.querySelectorAll("button");
const headline = document.querySelector("[data-creative-headline]");
const copy = document.querySelector("[data-creative-copy]");
let current = 0;
const creativeData = {
offer: {
headline: "MADE TO \n MOVE.",
copy: "A powerful offer with a clear next step."
},
story: {
headline: "BUILT FOR \n EVERY RUN.",
copy: "A story that connects with real runners."
},
proof: {
headline: "LOVED BY \n 10,000+ RUNNERS.",
copy: "Social proof that builds confidence fast."
}
};
function animateContent(element) {
element.style.opacity = "0";
element.style.transform = "translateY(8px)";
requestAnimationFrame(() => {
element.style.transition = "opacity 320ms ease, transform 320ms ease";
element.style.opacity = "1";
element.style.transform = "translateY(0)";
});
}
buttons.forEach((button, index) => {
button.addEventListener("click", () => {
if (index === current) return;
current = index;
buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
const data = creativeData[button.dataset.creativeButton];
if (!data) return;
headline.textContent = data.headline;
copy.textContent = data.copy;
animateContent(headline);
});
}
/* ============================================================
DASHBOARD
============================================================ */
const dashboard = document.querySelector("[data-dashboard]");
if (dashboard) {
const tabs = dashboard.querySelectorAll("[data-dashboard-tab]");
const panels = dashboard.querySelectorAll("[data-dashboard-panel]");
const playButton = dashboard.querySelector("[data-dashboard-play]");
const replayButton = dashboard.querySelector("[data-dashboard-replay]");
const chart = dashboard.querySelector(".chart path");
const stageOrder = ["overview", "seo", "ads", "tasks", "reports", "next"];
let currentStage = 0;
let playing = true;
let timer = null;
function showStage(name) {
panels.forEach((panel) => {
panel.hidden = panel.dataset.dashboardPanel !== name;
});
tabs.forEach((tab) => {
tab.setAttribute("aria-selected", String(tab.dataset.dashboardTab === name));
});
currentStage = stageOrder.indexOf(name);
}
function drawChart() {
if (!chart) return;
chart.style.strokeDashoffset = "1200";
requestAnimationFrame(() => {
chart.style.transition = "stroke-dashoffset 1.2s ease";
chart.style.strokeDashoffset = "0";
});
}
const cycleData = {
overview: { title: "Your growth, in one place.", description: "See what has been completed, what we're working on and what happens next." },
seo: { title: "Search visibility is improving.", description: "Technical fixes, content improvements and search opportunities are tracked in one place." },
ads: { title: "Your Meta Ads are live.", description: "Campaign structure, creative tests and spend are visible — without hiding the advertising account from you." },
tasks: { title: "Here is what we're working on.", description: "Completed work, current priorities and the next step are always visible." },
reports: { title: "Your monthly report, explained.", description: "Completed work, relevant numbers and the next priorities in plain language." },
next: { title: "What happens next.", description: "Review this week's priorities, approve the next content brief and receive your weekly written update." }
};
function animatePanel(name) {
const panel = dashboard.querySelector(`[data-dashboard-panel="${name}"]`);
if (!panel) return;
panel.style.opacity = "0";
panel.style.transform = "translateY(10px)";
requestAnimationFrame(() => {
panel.style.transition = "opacity 360ms ease, transform 360ms ease";
panel.style.opacity = "1";
panel.style.transform = "translateY(0)";
});
const data = cycleData[name];
const title = dashboard.querySelector("h3");
const description = dashboard.querySelector(".dashboard-header p");
if (data && title) title.textContent = data.title;
if (data && description) description.textContent = data.description;
}
function selectPanel(name) {
showStage(name);
animatePanel(name);
if (name === "seo") drawChart();
}
tabs.forEach((tab) => {
tab.addEventListener("click", () => selectPanel(tab.dataset.dashboardTab));
});
function startCycle() {
stopCycle();
timer = setInterval(() => {
currentStage = (currentStage + 1) % stageOrder.length;
selectPanel(stageOrder[currentStage]);
}, 6000);
}
function stopCycle() {
if (timer) {
clearInterval(timer);
timer = null;
}
}
if (playButton) {
playButton.addEventListener("click", () => {
playing = !playing;
playButton.setAttribute("aria-pressed", String(playing));
playButton.textContent = playing ? "Pause" : "Play";
if (playing) startCycle();
else stopCycle();
});
}
if (replayButton) {
replayButton.addEventListener("click", () => {
currentStage = 0;
selectPanel(stageOrder[0]);
if (playing) startCycle();
});
}
if (!reducedMotion) startCycle();
}
/* ============================================================
INDUSTRY DEMONSTRATION
============================================================ */
const industryData = {
ecommerce: {
label: "ONLINE STORES",
title: "Product discovery that leads to checkout.",
copy: "Product pages, category structure and campaign creative work together to turn search and social attention into purchases.",
points: ["Product discovery", "Purchase tracking", "Customer acquisition", "Creative performance", "Commercial efficiency"]
},
saas: {
label: "SAAS & SOFTWARE",
title: "Qualified trials, demos and signups.",
copy: "Search intent, product pages and campaign creative work together to turn qualified visitors into trials and demos.",
points: ["Qualified traffic", "Product discovery", "Trial registrations", "Demo enquiries", "Pipeline visibility"]
},
local: {
label: "LOCAL SERVICES",
title: "Be the obvious choice nearby.",
copy: "Local search, reviews and clear contact options help nearby customers choose you first.",
points: ["Local discovery", "Qualified enquiries", "Bookings", "Calls", "Lead tracking"]
},
clinic: {
label: "CLINICS & DENTISTS",
title: "Trusted care, easy to find.",
copy: "Local visibility, clear service information and simple booking help patients choose your practice.",
points: ["Local discovery", "Appointment bookings", "Service information", "Patient trust", "Review visibility"]
},
fashion: {
label: "FASHION BRANDS",
title: "Style that sells.",
copy: "Visual storytelling, product discovery and campaign creative turn attention into purchases.",
points: ["Product discovery", "Brand storytelling", "Campaign creative", "Purchase tracking", "Customer acquisition"]
},
restaurant: {
label: "RESTAURANTS",
title: "Full tables, every night.",
copy: "Local search, menus and reservation options help hungry customers find you and book a table.",
points: ["Local discovery", "Menu visibility", "Table bookings", "Customer reviews", "Repeat visits"]
},
realestate: {
label: "REAL ESTATE",
title: "The right buyers, the right listings.",
copy: "Property search, local visibility and clear enquiry options connect buyers with the right homes.",
points: ["Property discovery", "Local visibility", "Qualified enquiries", "Viewing bookings", "Agent visibility"]
},
coaching: {
label: "COACHES",
title: "Clients who are ready to start.",
copy: "Clear positioning, helpful content and simple booking help the right clients choose you.",
points: ["Qualified enquiries", "Programme discovery", "Booking enquiries", "Trust building", "Content visibility"]
},
home: {
label: "HOME SERVICES",
title: "Trusted help, on time.",
copy: "Local search and clear service information help homeowners choose a reliable professional.",
points: ["Local discovery", "Service information", "Quote requests", "Booking enquiries", "Review visibility"]
}
};
const industryDemo = document.querySelector("[data-industry-demo]");
if (industryDemo) {
const buttons = industryDemo.querySelectorAll("button");
const panel = document.querySelector("[data-industry-panel]");
buttons.forEach((button) => {
button.addEventListener("click", () => {
const industry = industryData[button.dataset.industryButton];
if (!industry || !panel) return;
buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
panel.querySelector("[data-industry-label]").textContent = industry.label;
panel.querySelector("[data-industry-title]").textContent = industry.title;
panel.querySelector("[data-industry-copy]").textContent = industry.copy;
panel.querySelector("[data-industry-list]").innerHTML = industry.points.map((point) => `<li>${point}</li>`).join("");
});
});
}
})();
