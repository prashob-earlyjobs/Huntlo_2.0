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
const p1 = rows.slice(1).filter((r) => (r[idx.Priority] || "").trim().toUpperCase() === "P1");

for (const r of p1) {
  console.log(
    JSON.stringify(
      {
        url: r[idx.URL],
        action: r[idx["Recommended Action"]],
        bestTitle: r[idx["Best Page Title"]],
        bestMeta: r[idx["Best Meta Description"]],
        currentTitle: r[idx["Current Title"]],
        currentMeta: r[idx["Current Meta Description"]],
        currentH1: r[idx["Current H1"]],
        notes: (r[idx["Positioning & Content Notes"]] || "").slice(0, 280),
        schemaTypes: r[idx["Recommended Schema Types"]],
      },
      null,
      0
    )
  );
}
