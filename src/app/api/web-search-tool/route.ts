import { google } from "@ai-sdk/google";
import {
  convertToModelMessages,
  streamText,
  UIMessage,
  InferUITools,
  UIDataTypes,
  stepCountIs,
} from "ai";

const tools = {
  google_search: google.tools.googleSearch({}),
};

export type ChatTools = InferUITools<typeof tools>;
export type ChatMessage = UIMessage<never, UIDataTypes, ChatTools>;

export async function POST(req: Request) {
  try {
    const { messages }: { messages: ChatMessage[] } = await req.json();

    const result = streamText({
      model: google("gemini-2.5-flash"),
      messages: await convertToModelMessages(messages),
      tools,
      stopWhen: stepCountIs(2),
    });
    console.log("this is the web search route");
    result.usage.then((usage) => {
      console.log({
        inputToken: usage.inputTokens,
        outputToken: usage.outputTokens,
        totalToken: usage.totalTokens,
      });
    });
    return result.toUIMessageStreamResponse({
      sendSources: true,
    });
  } catch (error) {
    console.log("Error streaming chat completion", error);
    return new Response("Failed to streaming chat completion", { status: 500 });
  }
}
