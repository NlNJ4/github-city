export const appConfig = {
  name: "GitHub City",
  description:
    "Turn your GitHub history into a living, explorable isometric city.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  locale: "en",
} as const;
