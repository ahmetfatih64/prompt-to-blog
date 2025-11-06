// generate.js
import 'dotenv/config';
import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from "fs";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("❌ Hata: GEMINI_API_KEY ortam değişkeni tanımlı değil!");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

async function main() {
  const prompt = process.argv[2] || "Write a short blog post about AI coding assistants.";
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  console.log("⏳ Gemini'ye istek gönderiliyor...");
  const result = await model.generateContent(prompt);

  const text = result.response.text();
  console.log("\n✅ Yanıt:\n");
  console.log(text);

  fs.writeFileSync("output.md", `# Generated Blog\n\n${text}`);
  console.log("\n💾 'output.md' dosyası oluşturuldu.");
}

main().catch((err) => {
  console.error("❌ Hata oluştu:", err);
});
