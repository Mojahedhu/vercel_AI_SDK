import { convertToModelMessages, streamText, UIMessage } from "ai";
import { registry } from "./models";

export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json();

    const result = streamText({
      model: registry.languageModel("google:fast"),
      messages: await convertToModelMessages(messages),
    });
    console.log("this is the chat route");

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.log("Error streaming chat completion", error);
    return new Response("Failed to streaming chat completion", { status: 500 });
  }
}
