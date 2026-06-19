import { generateReply } from "@/lib/chat-responder";

export const runtime = "nodejs";

type ChatRequestBody = {
  message?: string;
};

export async function POST(request: Request) {
  let body: ChatRequestBody;

  try {
    body = (await request.json()) as ChatRequestBody;
  } catch {
    return new Response("Invalid request body", { status: 400 });
  }

  const reply = generateReply(body.message ?? "");
  const tokens = reply.match(/\s+|\S+/g) ?? [reply];
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      for (const token of tokens) {
        controller.enqueue(encoder.encode(token));
        await new Promise((resolve) => setTimeout(resolve, 28));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
