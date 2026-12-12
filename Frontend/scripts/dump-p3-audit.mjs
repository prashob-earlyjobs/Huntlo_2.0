import fs from "node:fs";

const text = fs.readFileSync(
  "C:\\Users\\Lenovo\\Downloads\\Huntlo_Page_Audit_Voice_AI_Positioning.csv",
  "utf8"
);

function parseCSV(t) {
  const rows = [];
  let row = [];
  let cell = "";
  let i = 0;
  let q = false;
  while (i < t.length) {
    const c = t[i];
    if (q) {
      if (c === '"') {
        if (t[i + 1] === '"') {
          cell += '"';
          i += 2;
          continue;
        }
        q = false;
        i++;
        continue;
      }
      cell += c;
      i++;
      continue;
    }
    if (c === '"') {
      q = true;
      i++;
      continue;
    }
    if (c === ",") {
      row.push(cell);
      cell = "";
      i++;
      continue;
    }
    if (c === "\n" || c === "\r") {
      if (c === "\r" && t[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      i++;
      continue;
    }
    cell += c;
    i++;
  }
  if (cell.length || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

const rows = parseCSV(text);
const headers = rows[0];
const idx = Object.fromEntries(headers.map((h, i) => [h, i]));
const priorityKey =
  headers.find((h) => /prior/i.test(h)) ||
  headers.find((h) => /^p$/i.test(h));
const changeKey =
  headers.find((h) => /changes?\s*required/i.test(h)) ||
  headers.find((h) => /recommended\s*action/i.test(h)) ||
  headers.find((h) => /action/i.test(h));

console.log("HEADERS:", headers.join(" | "));
console.log("");

const data = rows.slice(1).filter((r) => r.some((c) => c && c.trim()));
const p3 = data.filter((r) => {
  const p = (r[idx[priorityKey]] || "").trim().toUpperCase();
  return p === "P3" || p === "3" || p.includes("P3");
});

const start = Number(process.env.P3_START || "0");
const count = Number(process.env.P3_COUNT || "20");
const batch = p3.slice(start, start + count);
console.log(`=== P3 ROWS ${start + 1}-${start + batch.length} (of ${p3.length}) ===\n`);
console.log("Priority col:", priorityKey);
console.log("Changes col:", changeKey);
console.log("");

for (let n = 0; n < batch.length; n++) {
  const r = batch[n];
  const url = r[idx.URL] || r[idx.Url] || r[idx.url] || "";
  const name = r[idx["Page Name"]] || "";
  const action = changeKey ? (r[idx[changeKey]] || "").trim() : "";
  const bestTitle = r[idx["Best Page Title"]] || r[idx["Best Title"]] || "";
  const bestMeta = r[idx["Best Meta Description"]] || r[idx["Best Meta"]] || "";
  const currentTitle = r[idx["Current Title"]] || "";
  const currentMeta = r[idx["Current Meta Description"]] || "";
  const currentH1 = r[idx["Current H1"]] || "";
  const notes = r[idx["Positioning & Content Notes"]] || "";
  const schemaRec = r[idx["Recommended Schema Types"]] || "";
  const ogImage = r[idx["Best OG / Twitter Image"]] || "";
  const auditComments = r[idx["Audit Comments"]] || "";
  // Dump every column that looks instructional
  const extra = {};
  for (const h of headers) {
    if (!h || !h.trim()) continue;
    const known = [
      "URL",
      "Url",
      "url",
      "Page Name",
      priorityKey,
      changeKey,
      "Best Page Title",
      "Best Title",
      "Best Meta Description",
      "Best Meta",
      "Current Title",
      "Current Meta Description",
      "Current H1",
      "Positioning & Content Notes",
      "Recommended Schema Types",
      "Best OG / Twitter Image",
      "Audit Comments",
    ];
    if (known.includes(h)) continue;
    const v = (r[idx[h]] || "").trim();
    if (v) extra[h] = v.slice(0, 500);
  }

  console.log(`--- #${start + n + 1} ---`);
  console.log("Page Name:", name);
  console.log("URL:", url);
  console.log("Changes Required / Action:", action);
  console.log("Best Title:", bestTitle);
  console.log("Best Meta:", bestMeta);
  console.log("Current Title:", currentTitle);
  console.log("Current Meta:", (currentMeta || "").slice(0, 200));
  console.log("Current H1:", currentH1);
  console.log("Audit Comments:", (auditComments || "").slice(0, 400));
  console.log("Positioning Notes:", (notes || "").slice(0, 500));
  console.log("Schema Rec:", schemaRec);
  console.log("Best OG:", (ogImage || "").slice(0, 300));
  if (Object.keys(extra).length) {
    console.log("Other columns:");
    for (const [k, v] of Object.entries(extra)) {
      console.log(`  [${k}]: ${v}`);
    }
  }
  console.log("");
}
