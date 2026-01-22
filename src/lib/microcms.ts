import { createClient } from "microcms-js-sdk";

export const client = createClient({
    serviceDomain: import.meta.env.MICROCMS_SERVICE_DOMAIN || "YOUR_DOMAIN",
    apiKey: import.meta.env.MICROCMS_API_KEY || "YOUR_API_KEY",
});
