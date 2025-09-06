// lib/errorHandler.ts
import { router } from "expo-router";

export const handleAppwriteError = (error: any) => {
    if (error?.message?.includes("Rate limit for the current endpoint has been exceeded")) {
        // 🔄 redirect user to rate-limit page
        // @ts-ignore
        router.replace("/rate-limit");
        return;
    }

    throw error; // otherwise, let normal error bubble up
};
