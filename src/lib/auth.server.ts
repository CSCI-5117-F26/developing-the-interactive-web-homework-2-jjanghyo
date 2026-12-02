import { betterAuth } from "better-auth";
import { db, mongo_client } from "./mongo";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { sveltekitCookies } from "better-auth/svelte-kit";
import { getRequestEvent } from "$app/server";
import { BETTER_AUTH_URL, GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET } from '$app/env/private';

export const auth = betterAuth({
  baseURL: BETTER_AUTH_URL,

  database: mongodbAdapter(db, {
    client:mongo_client,
  }),

  advanced: {
    database: {
      joins: true,
    },
  },

  plugins: [sveltekitCookies(getRequestEvent)],

  emailAndPassword: { 
    enabled: true, 
  },

  socialProviders: {
    github: { 
        clientId: GITHUB_CLIENT_ID as string, 
        clientSecret: GITHUB_CLIENT_SECRET as string, 
    }, 
  },
});
