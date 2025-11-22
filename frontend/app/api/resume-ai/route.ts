import OpenAI from "openai";
import { createRequire } from "module";
import { NextRequest } from "next/server";
const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";

    let resumeText = "";
    let question = "";

    // 🧾 Handle JSON requests (from text input or AI Q&A)
    if (contentType.includes("application/json")) {
      const body = await req.json();
      resumeText = body.resumeText || "";
      question = body.question || "";
    }

    // 📎 Handle form-data (file uploads)
    else if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const file = formData.get("file");

     if (file) {
  if (file instanceof File) {
    const buffer = Buffer.from(await file.arrayBuffer());
    const pdfData = await pdfParse(buffer);
    resumeText = pdfData.text;
  } else {
    console.error('Expected a File, got a string instead');
  }
}
    }

    if (!resumeText && !question) {
      return new Response(
        JSON.stringify({ error: "No input provided." }),
        { status: 400 }
      );
    }

    // 🧠 Choose prompt based on user input
    const userPrompt = question
      ? `You are a helpful career mentor. Answer this question in detail:\n\n${question}`
      : `You are a resume expert. Analyze this resume and suggest improvements:\n\n${resumeText}`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are an AI career assistant." },
        { role: "user", content: userPrompt },
      ],
      max_tokens: 500,
    });

    const suggestion = response.choices[0]?.message?.content || "No response.";

    return new Response(JSON.stringify({ suggestions: suggestion }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("❌ Error in /api/resume-ai:", error);
    return new Response(
      JSON.stringify({ error: "Failed to process the request." }),
      { status: 500 }
    );
  }
}
