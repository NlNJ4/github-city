import { z } from "zod";

export const publicProfileQuerySchema = z.object({
  username: z.string().min(1, "username is required"),
});

export const publicProfileSuccessResponseSchema = z.object({
  data: z.object({
    profile: z.object({
      username: z.string(),
      displayName: z.string().nullable(),
      avatarUrl: z.string(),
      profileUrl: z.string(),
      bio: z.string().nullable(),
      company: z.string().nullable(),
      location: z.string().nullable(),
      blogUrl: z.string().nullable(),
      publicRepositoryCount: z.number(),
      followerCount: z.number(),
      followingCount: z.number(),
      createdAt: z.string(),
    }),
    repositories: z.array(
      z.object({
        id: z.string(),
        name: z.string(),
        fullName: z.string(),
        description: z.string().nullable(),
        repositoryUrl: z.string(),
        homepageUrl: z.string().nullable(),
        defaultBranch: z.string(),
        isFork: z.boolean(),
        isArchived: z.boolean(),
        isTemplate: z.boolean(),
        isDisabled: z.boolean(),
        visibility: z.literal("public"),
        starCount: z.number(),
        forkCount: z.number(),
        watcherCount: z.number(),
        openIssueCount: z.number(),
        sizeKb: z.number(),
        primaryLanguage: z.string().nullable(),
        languages: z.array(
          z.object({
            name: z.string(),
            bytes: z.number(),
            percentage: z.number(),
          }),
        ),
        topics: z.array(z.string()),
        licenseName: z.string().nullable(),
        createdAt: z.string(),
        updatedAt: z.string(),
        pushedAt: z.string().nullable(),
      }),
    ),
    fetchedAt: z.string(),
    source: z.literal("github-rest"),
  }),
  meta: z.object({
    repositoryCount: z.number(),
    repositoryLimit: z.number(),
    isRepositoryListTruncated: z.boolean(),
    rateLimit: z.object({
      limit: z.number().nullable(),
      remaining: z.number().nullable(),
      resetAt: z.string().nullable(),
    }),
  }),
});

export const publicProfileErrorResponseSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
    retryable: z.boolean(),
  }),
});
