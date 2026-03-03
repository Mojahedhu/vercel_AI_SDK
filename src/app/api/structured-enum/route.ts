import { google } from "@ai-sdk/google";
import { generateText, Output } from "ai";

const num = Output.choice({
  options: ["positive", "negative", "neutral"],
});
export async function POST(req: Request) {
  try {
    const { text } = await req.json();
    const result = await generateText({
      output: num,
      model: google("gemini-2.5-flash-lite"),
      prompt: `Is ${text} positive, negative or neutral?`,
    });

    return Response.json(result.output);
  } catch (error) {
    console.log("Error generating text", error);
    return new Response("Field to generate a text", { status: 500 });
  }
}
