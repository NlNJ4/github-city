"use client";

import { useState, type FormEvent } from "react";
import {
  githubUsernameSchema,
  normalizeUsername,
} from "../schemas/github-username.schema";

interface GitHubUsernameFormProps {
  onSubmitted: (username: string) => void;
  isLoading: boolean;
}

export function GitHubUsernameForm({
  onSubmitted,
  isLoading,
}: GitHubUsernameFormProps) {
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const parsed = githubUsernameSchema.safeParse(input);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      setError(firstIssue?.message ?? "Invalid username");
      return;
    }

    const canonical = normalizeUsername(parsed.data);
    onSubmitted(canonical);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2" role="search">
      <label htmlFor="github-username" className="text-sm font-medium">
        GitHub username
      </label>
      <div className="flex gap-2">
        <input
          id="github-username"
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            if (error) setError(null);
          }}
          placeholder="e.g. khathathorn"
          disabled={isLoading}
          aria-invalid={!!error}
          aria-describedby={error ? "username-error" : undefined}
          className="border-input bg-background placeholder:text-muted-foreground focus:ring-ring flex-1 rounded-md border px-3 py-2 text-sm focus:ring-2 focus:outline-none disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={isLoading || input.trim().length === 0}
          className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md px-4 py-2 text-sm font-medium disabled:opacity-50"
        >
          {isLoading ? "Loading..." : "Explore"}
        </button>
      </div>
      {error && (
        <p
          id="username-error"
          className="text-destructive text-sm"
          role="alert"
        >
          {error}
        </p>
      )}
    </form>
  );
}
