import {
  createProviderRegistry,
  customProvider,
  defaultSettingsMiddleware,
  wrapLanguageModel,
} from "ai";
import { google as originalGoogle } from "@ai-sdk/google";

const customGoogle = customProvider({
  languageModels: {
    fast: originalGoogle("gemini-2.5-flash"),
    medium: originalGoogle("gemini-2.5-flash-lite"),
    reasoning: wrapLanguageModel({
      model: originalGoogle("gemini-2.5-pro"),
      middleware: defaultSettingsMiddleware({
        settings: {
          providerOptions: {
            google: {
              reasoningEffort: "high",
            },
          },
        },
      }),
    }),
  },
  fallbackProvider: originalGoogle,
});

export const registry = createProviderRegistry({
  google: customGoogle,
});
