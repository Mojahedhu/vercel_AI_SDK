import { experimental_transcribe as transcribe } from "ai";
import { elevenlabs } from "@ai-sdk/elevenlabs";
export async function POST(req: Request) {
  try {
    const formdata = await req.formData();
    const audioFile = formdata.get("audio") as File;
    if (!audioFile) {
      return Response.json(
        { error: "No audio file provided" },
        { status: 400 },
      );
    }

    // convert file to uint8Array
    const audioBuffer = audioFile.arrayBuffer();
    const uint8Array = new Uint8Array(await audioBuffer);

    const model = elevenlabs.transcription("scribe_v2");
    console.log("here", model);
    if (!model) {
      return Response.json({ error: "Failed to load model" }, { status: 500 });
    }
    // transcribe the audio
    const transcript = await transcribe({
      model,
      audio: uint8Array,
    });

    // return the transcript data
    return Response.json(transcript);
  } catch (error) {
    console.log("Error transcribing audio", error);
    return Response.json(
      { error: "Failed to transcribe audio" },
      {
        status: 500,
      },
    );
  }
}
