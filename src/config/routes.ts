export const routes = {
  home: "/",
  city: {
    index: "/city",
    fixture: (id: string) => `/city/${id}` as const,
    public: (slug: string) => `/city/${slug}` as const,
  },
  settings: "/settings",
  api: {
    me: "/api/me",
    auth: {
      github: "/api/auth/github",
      disconnect: "/api/auth/disconnect",
    },
    sync: {
      index: "/api/sync",
      status: "/api/sync/status",
      job: (id: string) => `/api/sync/${id}` as const,
    },
    city: {
      index: "/api/city",
      snapshot: "/api/city/snapshot",
      revisions: "/api/city/revisions",
      regenerate: "/api/city/regenerate",
      settings: "/api/city/settings",
      districts: "/api/city/districts",
      district: (id: string) => `/api/city/districts/${id}` as const,
    },
    public: {
      profile: (slug: string) => `/api/public/${slug}` as const,
      city: (slug: string) => `/api/public/${slug}/city` as const,
      timeline: (slug: string) => `/api/public/${slug}/timeline` as const,
    },
    share: {
      image: "/api/share/image",
    },
    og: (slug: string) => `/api/og/${slug}` as const,
    webhooks: {
      github: "/api/webhooks/github",
    },
  },
} as const;
