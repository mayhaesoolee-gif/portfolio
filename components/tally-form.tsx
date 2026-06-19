"use client";

import { useEffect, useState } from "react";

const TALLY_FORM_ID = "684ZZP";
const TALLY_EMBED_SRC = `https://tally.so/embed/${TALLY_FORM_ID}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`;

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

export function TallyForm() {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const SCRIPT_SRC = "https://tally.so/widgets/embed.js";

    const loadEmbeds = () => {
      if (typeof window.Tally !== "undefined") {
        window.Tally.loadEmbeds();
      }
    };

    if (document.querySelector(`script[src="${SCRIPT_SRC}"]`)) {
      loadEmbeds();
    } else {
      const script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.async = true;
      script.onload = loadEmbeds;
      document.body.appendChild(script);
    }

    const handleMessage = (event: MessageEvent) => {
      if (typeof event.data !== "string" || !event.data.includes("Tally."))
        return;

      try {
        const payload = JSON.parse(event.data) as {
          event?: string;
          payload?: { formId?: string };
        };

        if (
          payload.event === "Tally.FormSubmitted" &&
          payload.payload?.formId === TALLY_FORM_ID
        ) {
          setSubmitted(true);
        }
      } catch {
        // Ignore non-JSON messages from other sources.
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  if (submitted) {
    return (
      <div className="mt-10 flex min-h-[28rem] w-full items-center justify-center bg-white/60 p-6 text-center backdrop-blur-sm md:min-h-[34rem] md:p-10">
        <p className="max-w-md font-serif text-2xl leading-snug text-foreground md:text-3xl">
          Got it! Thanks for reaching out. I&apos;ll review your message and get
          back to you soon.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-10 w-full bg-white/60 p-4 backdrop-blur-sm md:p-8">
      <iframe
        data-tally-src={TALLY_EMBED_SRC}
        loading="lazy"
        width="100%"
        height="760"
        title="Work request form"
        className="min-h-[40rem] w-full md:min-h-[48rem]"
      />
    </div>
  );
}
