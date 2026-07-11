import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Birthday, Caps❤️" },
      { name: "description", content: "A magical, cinematic birthday website — a love letter, our memories, and a surprise made just for you." },
      { property: "og:title", content: "Happy Birthday, My Love ❤️" },
      { property: "og:description", content: "A magical, cinematic birthday website — a love letter, our memories, and a surprise made just for you." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  // The romantic birthday site lives as pure HTML/CSS/JS in /public.
  // We mount it full-screen via iframe so the three separate files are served as-is.
  return (
    <iframe
      src="/birthday.html"
      title="Happy Birthday"
      style={{
        border: "none",
        width: "100vw",
        height: "100vh",
        display: "block",
        position: "fixed",
        inset: 0,
      }}
    />
  );
}
