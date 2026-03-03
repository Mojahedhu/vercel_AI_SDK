import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent(prompt);
    const response = result.response;

    return NextResponse.json({ text: response.text() });
  } catch (error) {
    return NextResponse.json(
      { error: error || "Something went wrong" },
      { status: 500 },
    );
  }
}
