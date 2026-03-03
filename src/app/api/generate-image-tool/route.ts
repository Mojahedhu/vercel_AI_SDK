import { google } from "@ai-sdk/google";
import {
  convertToModelMessages,
  generateImage,
  InferUITools,
  stepCountIs,
  streamText,
  tool,
  UIDataTypes,
  UIMessage,
} from "ai";
import z from "zod";

const tools = {
  generateImage: tool({
    description: "Generate an Image",
    inputSchema: z.object({
      prompt: z.string().describe("The prompt to generate an image for"),
    }),
    execute: async ({ prompt }) => {
      const { image } = await generateImage({
        model: google.imageModel("gemini-2.5-flash-image"),
        prompt,
        size: "1024x1024",
        providerOptions: {
          google: { style: "vivid", quality: "hd" },
        },
      });
      return image.base64;
    },
    toModelOutput: () => {
      // Returning base64 image will exceed the context window of the model. Return a placeholder text instead.
      return {
        type: "content",
        value: [
          {
            type: "text",
            text: "generated image in base64",
          },
        ],
      };
    },
  }),
};

export type chatTool = InferUITools<typeof tools>;
export type ChatMessage = UIMessage<never, UIDataTypes, chatTool>;

export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json();
    console.log("multi chat route is working");
    const result = streamText({
      model: google("gemini-2.5-flash"),
      messages: await convertToModelMessages(messages),
      tools,
      stopWhen: stepCountIs(2),
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.log("Error streaming chat completion", error);
    return new Response("Failed to streaming chat completion", { status: 500 });
  }
}
