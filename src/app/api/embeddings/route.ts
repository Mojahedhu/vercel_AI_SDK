import { google } from "@ai-sdk/google";
import { embed, embedMany } from "ai";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Check if w're dealing with multiple text
    if (Array.isArray(body.texts)) {
      const { values, embeddings, usage } = await embedMany({
        model: google.embedding("gemini-embedding-001"),
        values: body.texts,
        maxParallelCalls: 1,
      });

      return Response.json({
        values,
        embeddings,
        usage,
        count: embeddings.length,
        dimension: embeddings[0].length,
      });
    }

    const { value, embedding, usage } = await embed({
      model: google.embedding("gemini-embedding-001"),
      value: body.text,
    });

    return Response.json({
      value,
      embedding,
      usage,
      dimension: embedding.length,
    });
  } catch (error) {
    console.log("Error generating Embedding", error);
    return Response.json(
      { error: "Field to generate a text" },
      { status: 500 },
    );
  }
}
