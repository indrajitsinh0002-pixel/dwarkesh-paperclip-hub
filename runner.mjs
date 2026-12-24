import fs from "node:fs";
import path from "node:path";

const data = JSON.parse(fs.readFileSync("./tasks.json", "utf8"));
const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

console.log(`Company: ${data.company} | Tickets: ${data.tickets.length}`);

if (!apiKey) {
  console.log("Dry-run OK: GEMINI_API_KEY set nahi hai.");
    process.exit(0);
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const sections = [`# Dwarkesh Energy — Paperclip Run (${new Date().toISOString()})\n`];

    for (const ticket of data.tickets) {
      const prompt = `You are ${ticket.role} at ${data.company}. Task: ${ticket.title}. Write a concise, actionable draft in English.`;
        const res = await fetch(url, {
            method: "POST",
                headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                          contents: [{ parts: [{ text: prompt }] }],
                              }),
                                });

                                  if (!res.ok) {
                                      const errText = await res.text();
                                          console.error(`API Error on ${ticket.id} (${res.status}):`, errText);
                                              process.exit(1);
                                                }

                                                  const json = await res.json();
                                                    const reply = json?.candidates?.[0]?.content?.parts?.map((p) => p.text).join("").trim() || "(No text)";
                                                      console.log(`\n--- ${ticket.id} (${ticket.role}) ---\n${reply}`);
                                                        sections.push(`## ${ticket.id} — ${ticket.role}\n**Task:** ${ticket.title}\n\n${reply}\n`);
                                                        }

                                                        fs.mkdirSync("./outputs", { recursive: true });
                                                        fs.writeFileSync(path.join("./outputs", "latest-run.md"), sections.join("\n"), "utf8");
                                                        console.log("\nSaved: outputs/latest-run.md");
                                                        