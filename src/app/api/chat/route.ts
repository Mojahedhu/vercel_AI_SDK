import { google } from "@ai-sdk/google";
import { convertToModelMessages, streamText, UIMessage } from "ai";

export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json();

    const result = streamText({
      model: google("gemini-2.5-flash"),
      messages: [
        {
          role: "system",
          content:
            "You are a helpful assistant Keep responses under 3 sentences and focus on practical examples.",
        },
        ...(await convertToModelMessages(messages)),
      ],
    });
    console.log("this is the chat route");
    result.usage.then((usage) => {
      console.log({
        inputToken: usage.inputTokens,
        outputToken: usage.outputTokens,
        totalToken: usage.totalTokens,
      });
    });
    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.log("Error streaming chat completion", error);
    return new Response("Failed to streaming chat completion", { status: 500 });
  }
}
