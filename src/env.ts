import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
    GITHUB_CLIENT_SECRET: {
    },
    GITHUB_CLIENT_ID: {
    },
    MONGO_MONGODB_URI: {},
    BETTER_AUTH_SECRET: {},
    BETTER_AUTH_URL: {},
})
