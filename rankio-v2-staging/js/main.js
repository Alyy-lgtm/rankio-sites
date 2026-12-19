"use strict";
(() => {
const root = document.documentElement;
root.classList.add("js");
const page = document.body.dataset.page || "home";
const sharedHeader = document.querySelector("[data-shared-header]");
const sharedFooter = document.querySelector("[data-shared-footer]");
if (sharedHeader) {
sharedHeader.classList.add("site-header");
sharedHeader.innerHTML = `
<div class="container nav-container">
<a class="brand" href="index.html">
<span class="brand-icon">
<img src="data:image/webp;base64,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" alt="RANKIO" width="48" height="48" loading="lazy">
<span>R</span>
</span>
<span class="brand-text">
<strong>RANKIO<span>.</span></strong>
<small>BE SEEN. BE CHOSEN.</small>
</span>
</a>
<nav class="main-nav" id="main-navigation" aria-label="Main navigation">
<a href="index.html" data-nav="home">Home</a>
<a href="services.html" data-nav="services">Services</a>
<a href="plans.html" data-nav="plans">Plans</a>
<a href="process.html" data-nav="process">Process</a>
<a href="faq.html" data-nav="faq">FAQ</a>
</nav>
<div class="nav-actions">
<button class="menu-toggle" type="button" aria-label="Toggle navigation" aria-controls="main-navigation" aria-expanded="false">
<span></span><span></span><span></span>
</button>
</div>
</div>`;
}
if (sharedFooter) {
sharedFooter.classList.add("site-footer", "compact-footer");
sharedFooter.innerHTML = `
<div class="container">
<div class="footer-grid">
<div class="footer-brand">
<a class="footer-wordmark" href="index.html">RANKIO<span>.</span></a>
<p>Be Seen. Be Chosen.</p>
<a href="mailto:hello@rankio.agency">hello@rankio.agency</a>
</div>
<div>
<h3>Explore</h3>
<a href="index.html">Home</a>
<a href="services.html">Services</a>
<a href="plans.html">Plans</a>
<a href="process.html">Process</a>
<a href="faq.html">FAQ</a>
</div>
<div>
<h3>Work With Us</h3>
<a href="services.html#seo">SEO Services</a>
<a href="services.html#meta">Meta Ads</a>
<a href="audit.html">Free Audit</a>
</div>
<div>
<h3>Legal</h3>
<a href="privacy.html">Privacy Policy</a>
<a href="terms.html">Terms of Service</a>
<a href="cookies.html">Cookies</a>
</div>
<div class="footer-bottom">
<small>© 2026 RANKIO. All rights reserved.</small>
<a href="#main">Back to top ↑</a>
</div>
`;
}
const navLinks = document.querySelectorAll("[data-nav]");
navLinks.forEach((link) => {
if (link.dataset.nav === page) {
link.setAttribute("aria-current", "page");
}
});
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (toggle && nav) {
toggle.addEventListener("click", () => {
const isOpen = nav.classList.toggle("open");
toggle.setAttribute("aria-expanded", String(isOpen));
document.body.classList.toggle("menu-open", isOpen);
});
nav.querySelectorAll("a").forEach((link) => {
link.addEventListener("click", () => {
nav.classList.remove("open");
toggle.setAttribute("aria-expanded", "false");
document.body.classList.remove("menu-open");
});
});
document.addEventListener("keydown", (event) => {
if (event.key === "Escape" && nav.classList.contains("open")) {
nav.classList.remove("open");
toggle.setAttribute("aria-expanded", "false");
document.body.classList.remove("menu-open");
toggle.focus();
}
});
}
const header = document.querySelector("[data-header], .site-header");
if (header) {
const onScroll = () => {
header.classList.toggle("is-scrolled", window.scrollY > 24);
};
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
}
const faqSearch = document.querySelector("[data-faq-search]");
if (faqSearch) {
const items = Array.from(document.querySelectorAll("[data-faq-item]"));
const count = document.querySelector("[data-faq-count]");
const empty = document.querySelector("[data-faq-empty]");
const update = () => {
const query = faqSearch.value.trim().toLowerCase();
let visible = 0;
items.forEach((item) => {
const text = item.textContent.toLowerCase();
const match = !query || text.includes(query);
item.hidden = !match;
if (match) visible += 1;
});
if (count) {
count.textContent = visible ? `${visible} question${visible === 1 ? "" : "s"} shown.` : "";
}
if (empty) empty.hidden = visible !== 0;
};
faqSearch.addEventListener("input", update);
update();
}
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReducedMotion) {
root.classList.add("motion-ready");
const revealItems = document.querySelectorAll("[data-reveal], .reveal");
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
})();
