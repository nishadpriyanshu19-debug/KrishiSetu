// advisor.js
export function advise({ ph, moisture, npk, lastCrop }) {
  const phVal = Number(ph);
  const moist = Number(moisture);
  const options = [];

  if (Number.isFinite(phVal)) {
    if (phVal < 5.5) options.push("Potato", "Pineapple", "Tea");
    else if (phVal <= 6.5) options.push("Rice", "Maize", "Groundnut");
    else if (phVal <= 7.5) options.push("Wheat", "Barley", "Sugarcane");
    else options.push("Cotton", "Millet", "Sorghum");
  }

  if (Number.isFinite(moist)) {
    if (moist > 60) options.unshift("Paddy");
    if (moist < 20) options.unshift("Pearl Millet");
  }

  if (lastCrop) {
    const lc = String(lastCrop).toLowerCase();
    for (let i = options.length - 1; i >= 0; i--) {
      if (options[i].toLowerCase() === lc) options.splice(i, 1);
    }
  }

  // unique top 5 (instead of 3)
  const seen = new Set();
  const uniq = [];
  for (const c of options) {
    if (!seen.has(c)) {
      seen.add(c);
      uniq.push(c);
    }
    if (uniq.length >= 5) break;   // changed from 3 → 5
  }

  const recommended = uniq[0] || "Wheat";
  const reasoning = `Based on pH=${ph ?? "?"}, moisture=${moisture ?? "?"}, and rotation from "${lastCrop ?? "unknown"}".`;

  return { recommended, options: uniq, reasoning };
}
