"use strict";
(() => {
const estimator = document.querySelector("[data-estimator]");
if (!estimator) return;
const currency = new Intl.NumberFormat("en-US", {
style: "currency",
currency: "USD",
maximumFractionDigits: 0
});
const fields = {
visitors: estimator.querySelector('[data-estimator-field="visitors"]'),
conversion: estimator.querySelector('[data-estimator-field="conversion"]'),
value: estimator.querySelector('[data-estimator-field="value"]'),
growth: estimator.querySelector('[data-estimator-field="growth"]'),
spend: estimator.querySelector('[data-estimator-field="spend"]'),
roas: estimator.querySelector('[data-estimator-field="roas"]')
};
const outputs = {
seo: estimator.querySelector("[data-estimator-output='seo']"),
ads: estimator.querySelector("[data-estimator-output='ads']"),
low: estimator.querySelector("[data-estimator-output='low']"),
high: estimator.querySelector("[data-estimator-output='high']"),
annual: estimator.querySelector("[data-estimator-output='annual']")
};
const getValue = (field, fallback) => {
const value = Number(field?.value);
return Number.isFinite(value) ? value : fallback;
};
const setRangeLabel = (field) => {
const label = field.closest(".estimator-field")?.querySelector("output, [data-range-value]");
if (!label) return;
if (field.dataset.estimatorField === "roas") {
label.textContent = `${getValue(field, 2).toFixed(2)}×`;
return;
}
label.textContent = field.dataset.estimatorField === "conversion" || field.dataset.estimatorField === "growth" ? `${getValue(field, 0)}%` : getValue(field, 0).toLocaleString("en-US");
};
function calculateScenario({ visitors = 5000, conversionRate = 2, averageValue = 80, trafficGrowth = 20, adSpend = 1500, advertisingReturn = 2 } = {}) {
const monthlyVisitors = Math.max(0, visitors);
const monthlyLeads = (monthlyVisitors * Math.max(0, conversionRate)) / 100;
const baseRevenue = monthlyLeads * Math.max(0, averageValue);
const additionalLeads = (monthlyLeads * Math.max(0, trafficGrowth)) / 100;
const seoRevenue = additionalLeads * Math.max(0, averageValue);
const adRevenue = Math.max(0, adSpend) * Math.max(0, advertisingReturn);
const combined = seoRevenue + adRevenue;
return {
seoRevenue,
adRevenue,
low: combined * 0.6,
high: combined,
annual: combined * 12
};
}
function update() {
const values = {
visitors: getValue(fields.visitors, 5000),
conversionRate: getValue(fields.conversion, 2),
averageValue: getValue(fields.value, 80),
trafficGrowth: getValue(fields.growth, 20),
adSpend: getValue(fields.spend, 1500),
advertisingReturn: getValue(fields.roas, 2)
};
const result = calculateScenario(values);
if (outputs.seo) outputs.seo.textContent = currency.format(result.seoRevenue);
if (outputs.ads) outputs.ads.textContent = currency.format(result.adRevenue);
if (outputs.low) outputs.low.textContent = currency.format(result.low);
if (outputs.high) outputs.high.textContent = currency.format(result.high);
if (outputs.annual) outputs.annual.textContent = currency.format(result.annual);
}
Object.values(fields).forEach((field) => {
if (!field) return;
setRangeLabel(field);
field.addEventListener("input", () => {
setRangeLabel(field);
update();
});
});
const resetButton = estimator.querySelector("[data-estimator-reset]");
if (resetButton) {
resetButton.addEventListener("click", () => {
Object.entries({
visitors: 5000,
conversion: 2,
value: 80,
growth: 20,
spend: 1500,
roas: 2
}).forEach(([key, value]) => {
const field = fields[key];
if (field) {
field.value = value;
setRangeLabel(field);
}
});
update();
});
}
update();
})();
