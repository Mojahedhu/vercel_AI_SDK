import { google } from "@ai-sdk/google";
import { Output, streamText } from "ai";
import { pokemonSchema } from "./schema";

export async function POST(req: Request) {
  try {
    const { type } = await req.json();

    const output = Output.array({ element: pokemonSchema });

    const result = streamText({
      output,
      model: google("gemini-2.5-flash-lite"),
      prompt: `Generate a list of 5 ${type} pokemon.`,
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
    return new Response("failed to stream text", { status: 500 });
  }
}
