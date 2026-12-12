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
console.log("COLUMNS:");
headers.forEach((h, i) => console.log(`${i}\t${h}`));

const idx = Object.fromEntries(headers.map((h, i) => [h, i]));
const priorityKey =
  headers.find((h) => /prior/i.test(h)) ||
  headers.find((h) => /^p$/i.test(h)) ||
  headers.find((h) => /tier|rank/i.test(h));
const changeKey =
  headers.find((h) => /changes?\s*required/i.test(h)) ||
  headers.find((h) => /recommended\s*action/i.test(h)) ||
  headers.find((h) => /action/i.test(h));

console.log("\nDetected priority col:", priorityKey);
console.log("Detected changes col:", changeKey);

const data = rows.slice(1).filter((r) => r.some((c) => c && c.trim()));
const priorityCounts = {};
for (const r of data) {
  const p = (r[idx[priorityKey]] || "").trim() || "(empty)";
  priorityCounts[p] = (priorityCounts[p] || 0) + 1;
}
console.log("\nPriority value counts:");
for (const [k, v] of Object.entries(priorityCounts).sort((a, b) => b[1] - a[1])) {
  console.log(`  ${JSON.stringify(k)}: ${v}`);
}

const p1 = data.filter((r) => {
  const p = (r[idx[priorityKey]] || "").trim().toUpperCase();
  return p === "P1" || p === "1" || p.includes("P1");
});

console.log(`\n=== P1 ROWS (${p1.length}) ===\n`);
for (const r of p1) {
  const url = r[idx.URL] || r[idx.Url] || r[idx.url] || "";
  const title = r[idx["Best Title"]] || r[idx["Best title"]] || "";
  const meta = r[idx["Best Meta Description"]] || r[idx["Best Meta"]] || "";
  const action = changeKey ? r[idx[changeKey]] || "" : "";
  const currentTitle = r[idx["Current Title"]] || "";
  const currentMeta = r[idx["Current Meta Description"]] || r[idx["Current Meta"]] || "";
  console.log("---");
  console.log("URL:", url);
  console.log("Priority:", r[idx[priorityKey]]);
  console.log("Changes Required / Action:", action);
  console.log("Best Title:", title);
  console.log("Best Meta:", meta);
  console.log("Current Title:", currentTitle);
  console.log("Current Meta:", currentMeta);
  // dump other useful fields briefly
  for (const h of headers) {
    if (!h) continue;
    const lower = h.toLowerCase();
    if (
      /h1|canonical|schema|og|position|note|recommend|fix|issue|gap/i.test(lower) &&
      r[idx[h]]?.trim()
    ) {
      console.log(`${h}:`, r[idx[h]].slice(0, 500));
    }
  }
  console.log("");
}
