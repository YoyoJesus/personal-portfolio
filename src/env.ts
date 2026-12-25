import { defineEnvVars } from "@sveltejs/kit/env";

// The page explains or hides a section when its key is missing, so none of these may fail the build.
const optional = (value?: string) => value;

export const variables = defineEnvVars({
  PUBLIC_EMAILJS_SERVICE_ID: { public: true, static: true },
  PUBLIC_EMAILJS_TEMPLATE_ID: { public: true, static: true },
  PUBLIC_EMAILJS_PUBLIC_KEY: { public: true, static: true },
  SPOTIFY_CLIENT_ID: { schema: optional },
  SPOTIFY_CLIENT_SECRET: { schema: optional },
  SPOTIFY_REFRESH_TOKEN: { schema: optional },
  STEAM_API_KEY: { schema: optional },
  OPENXBL_API_KEY: { schema: optional },
});
