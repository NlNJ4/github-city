import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { fetchGitHubPublicData } from "@/features/github/api/fetch-github-public-data";
import { GitHubApiError } from "@/features/github/api/github-api-errors";
import { publicProfileQuerySchema } from "@/features/github/schemas/github-public-data.schema";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username") ?? "";

  const queryParsed = publicProfileQuerySchema.safeParse({ username });
  if (!queryParsed.success) {
    return NextResponse.json(
      {
        error: {
          code: "INVALID_USERNAME",
          message: "A GitHub username is required.",
          retryable: false,
        },
      },
      { status: 400 },
    );
  }

  try {
    const result = await fetchGitHubPublicData({
      username: queryParsed.data.username,
    });

    const response = NextResponse.json(
      {
        data: result.data,
        meta: result.meta,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": `public, s-maxage=${300}, stale-while-revalidate=${600}`,
        },
      },
    );

    return response;
  } catch (error) {
    if (error instanceof GitHubApiError) {
      return NextResponse.json(error.toClientResponse(), {
        status: error.toHttpStatus(),
      });
    }

    console.error("[github/public-profile] Unexpected error:", error);
    return NextResponse.json(
      {
        error: {
          code: "UNKNOWN_ERROR",
          message: "An unexpected error occurred.",
          retryable: false,
        },
      },
      { status: 500 },
    );
  }
}
