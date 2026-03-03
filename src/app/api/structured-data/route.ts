import { Output, streamText } from "ai";
import { google } from "@ai-sdk/google";
import { recipeSchema } from "./schema";

const output = Output.object({
  schema: recipeSchema,
});

export async function POST(req: Request) {
  try {
    const { dish } = await req.json();

    const result = streamText({
      output,
      model: google("gemini-2.5-flash"),
      prompt: `Generate a recipe for ${dish}.`,
    });

    result.usage.then((usage) => {
      console.log({
        inputToken: usage.inputTokens,
        outputToken: usage.outputTokens,
        totalToken: usage.totalTokens,
      });
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.log("Error streaming text", error);
    return new Response("Failed to streaming text", { status: 500 });
  }
}
