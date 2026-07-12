// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { describe, expect, test } from "bun:test";
import { buildAppAuthContextValue } from "./app-auth-provider-model";

const chatGptAuth = {
  authMethod: "chatgpt" as const,
  email: "login@example.com",
  isCopilotApiAvailable: false,
  isLoading: false,
  openAIAuth: "chatgpt" as const,
  planAtLogin: "team",
  requiresAuth: true,
};

describe("app auth provider model", () => {
  test("projects account-info identity for ChatGPT auth", () => {
    expect(
      buildAppAuthContextValue(chatGptAuth, {
        accountId: "account-1",
        computeResidency: "us",
        email: "query@example.com",
        plan: "plus",
        userId: "user-1",
      }),
    ).toEqual({
      accountId: "account-1",
      authMethod: "chatgpt",
      computeResidency: "us",
      email: "login@example.com",
      isCopilotApiAvailable: false,
      isLoading: false,
      openAIAuth: "chatgpt",
      planAtLogin: "team",
      requiresAuth: true,
      userId: "user-1",
    });
  });

  test("does not leak account-info identity to non-ChatGPT auth", () => {
    expect(
      buildAppAuthContextValue(
        {
          ...chatGptAuth,
          authMethod: "apikey",
          openAIAuth: "apikey",
        },
        {
          accountId: "account-1",
          computeResidency: "us",
          email: "query@example.com",
          plan: "plus",
          userId: "user-1",
        },
      ),
    ).toMatchObject({
      accountId: null,
      computeResidency: null,
      email: null,
      planAtLogin: null,
      userId: null,
    });
  });

  test("falls back to account-info email and plan", () => {
    expect(
      buildAppAuthContextValue(
        { ...chatGptAuth, email: null, planAtLogin: null },
        { email: "query@example.com", plan: "plus" },
      ),
    ).toMatchObject({
      email: "query@example.com",
      planAtLogin: "plus",
    });
  });
});
