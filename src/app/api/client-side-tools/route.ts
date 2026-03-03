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
import ImageKit from "@imagekit/nodejs";

const uploadImage = async (image: string) => {
  const imageKit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  });
  const response = await imageKit.files.upload({
    file: image, //file content to upload
    fileName: "generated_image.png", // desired file name
  });

  return response.url;
};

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
      const imageURL = await uploadImage(image.base64);
      return imageURL;
    },
  }),
  changeBackground: tool({
    description:
      "Replace image background with AI-generated scenes based on text prompt",
    inputSchema: z.object({
      imageUrl: z.string().describe("URL of the upload image"),
      backgroundPrompt: z
        .string()
        .describe(
          `Describe of the new background (e.g. "tropical beach sunset", "modern office", mountain landscape")`,
        ),
    }),
    outputSchema: z.string().describe("The transformed image url"),
  }),
  removeBackground: tool({
    description: "Remove the background of an image",
    inputSchema: z.object({
      imageUrl: z.string().describe("URL of the upload image"),
    }),
    outputSchema: z.string().describe("The transformed image url"),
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
      stopWhen: stepCountIs(3),
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.log("Error streaming chat completion", error);
    return new Response("Failed to streaming chat completion", { status: 500 });
  }
}
