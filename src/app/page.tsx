import { GitHubPublicDataPanel } from "@/features/github/components/github-public-data-panel";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col items-center gap-8 px-4 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">GitHub City</h1>
        <p className="text-muted-foreground mt-2">
          Your developer journey, visualized as a place.
        </p>
      </div>
      <GitHubPublicDataPanel />
    </main>
  );
}
