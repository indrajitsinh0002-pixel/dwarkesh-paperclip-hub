import fs from "node:fs";

const data = JSON.parse(fs.readFileSync("./tasks.json", "utf8"));
const apiKey = process.env.GEMINI_API_KEY;

console.log(`Company: ${data.company} | Owner: ${data.owner}`);
for (const t of data.tickets) {
  console.log(`- [${t.status}] ${t.id} (${t.role}): ${t.title}`);
}

if (!apiKey) {
  console.log("\nDry-run OK: GEMINI_API_KEY abhi set nahi hai. Setup complete.");
  process.exit(0);
}

console.log("\nGEMINI_API_KEY detected. Ready for live Gemini API check.");
