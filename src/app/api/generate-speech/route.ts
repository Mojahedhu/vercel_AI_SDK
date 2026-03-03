import { elevenlabs } from "@ai-sdk/elevenlabs";

import { experimental_generateSpeech as generateSpeech } from "ai";

export async function POST(req: Request) {
  try {
    const { text } = await req.json();
    const model = elevenlabs.speech("eleven_v3");
    console.log(model);
    if (!model) {
      return Response.json({ error: "No ai model" }, { status: 500 });
    }

    const { audio } = await generateSpeech({
      model,
      text,
    });
    const clearBuffer = new Uint8Array(audio.uint8Array);

    return new Response(clearBuffer, {
      headers: {
        "Content-Type": audio.mediaType || "audio/mpeg",
      },
    });
  } catch (error) {
    console.log("Speed generation Error", error);
    return Response.json({ error: "Speed generation failed" }, { status: 500 });
  }
}
