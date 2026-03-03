import { google } from "@ai-sdk/google";
import { generateText } from "ai";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();
    const { text } = await generateText({
      model: google("gemini-2.5-flash"),
      prompt,
    });
    return Response.json({ text });
  } catch (error) {
    console.log("Error generating text", error);
    return Response.json(
      { error: "Field to generate a text" },
      { status: 500 },
    );
  }
}
