import { generateImage } from "ai";
import { google } from "@ai-sdk/google";
export async function POST(req: Request) {
  const { prompt } = await req.json();

  try {
    const { image } = await generateImage({
      model: google.image("gemini-2.5-flash-image"),
      prompt,
      size: "1024x1024",
      providerOptions: {
        google: {
          style: "realistic, vivid",
          quality: "hd",
        },
      },
    });
    return Response.json(image.base64);
  } catch (error) {
    console.log("Error generating image", error);
    return new Response("failed to generate image", { status: 500 });
  }
}
