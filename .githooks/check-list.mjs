import {execFileSync} from "node:child_process";
import {readFileSync} from "node:fs";
const allowed = [
              '\u{1F396}\uFE0F',  // 🎖️ official
              '\u{1F40D}',        // 🐍 Python
              '\u{1F4C7}',        // 📇 TypeScript/JS
              '\u{1F3CE}\uFE0F',  // 🏎️ Go
              '\u{1F980}',        // 🦀 Rust
              '#\uFE0F\u20E3',   // #️⃣ C#
              '\u2615',           // ☕ Java
              '\u{1F30A}',        // 🌊 C/C++
              '\u{1F48E}',        // 💎 Ruby
              '\u2601\uFE0F',    // ☁️ Cloud
              '\u{1F3E0}',        // 🏠 Local
              '\u{1F4DF}',        // 📟 Embedded
              '\u{1F34E}',        // 🍎 macOS
              '\u{1FA9F}',        // 🪟 Windows
              '\u{1F427}',        // 🐧 Linux
            ];
const text = readFileSync("README.md", "utf8").toLowerCase();
const patch = execFileSync("git", ["diff", "--no-color", "-U0", process.argv[2], "HEAD", "--", "README.md"],
                          {encoding:"utf8",maxBuffer:16*1024*1024});
for (const line of patch.split("\n").filter(s => /^\+\s*-\s*\[/.test(s))) {
  const link = line.match(/\[([^\]]+)\]\(https:\/\/github\.com\/([^/]+\/[^/)]+)\)/i);
  if (!link || link[1] !== link[2]) throw Error("Use [owner/repo](https://github.com/owner/repo)");
  if (text.split("(https://github.com/"+link[2].toLowerCase()+")").length>2) throw Error("Duplicate "+link[2]);
  const icons = line.match(/\p{Emoji_Presentation}|\p{Emoji}\uFE0F/gu) || [];
  if (!allowed.some(e=>line.includes(e)) || icons.some(i=>!allowed.some(e=>e.includes(i)||i.includes(e))))
    throw Error("Check listing icons for "+link[2]);
  if (!line.includes("glama.ai/mcp/servers/") || !line.includes("/badges/score.svg"))
    console.warn("Consider a Glama score badge for "+link[2]);
}
console.log("Listing checks passed");
