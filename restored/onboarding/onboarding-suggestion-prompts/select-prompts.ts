// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
// Normalizes onboarding roles and interleaves their prompt suggestions fairly.
import {
  MAX_ONBOARDING_SUGGESTION_PROMPTS,
  onboardingSuggestionPromptsByRole,
} from "./catalog";
import type {
  OnboardingSuggestionPrompt,
  OnboardingSuggestionRole,
} from "./types";

export interface OnboardingSuggestionPromptSelection {
  role: OnboardingSuggestionRole;
  suggestionPrompts: OnboardingSuggestionPrompt[];
}

export function initOnboardingSuggestionPromptSelectionChunk(): void {}

export function buildOnboardingSuggestionPromptsForRoles({
  roles,
}: {
  roles: readonly string[];
}): OnboardingSuggestionPromptSelection {
  return {
    role: normalizeOnboardingSuggestionRole(roles[0] ?? "something_else"),
    suggestionPrompts: interleaveOnboardingSuggestionPrompts({
      roles,
      promptsByRole: onboardingSuggestionPromptsByRole,
    }),
  };
}

function normalizeOnboardingSuggestionRole(
  role: string,
): OnboardingSuggestionRole {
  if (role === "default") {
    return "engineering";
  }
  if (role in onboardingSuggestionPromptsByRole) {
    return role as OnboardingSuggestionRole;
  }
  return "something_else";
}

function normalizeOnboardingSuggestionRoles(
  roles: readonly string[],
): OnboardingSuggestionRole[] {
  const populatedRoles = roles.length > 0 ? roles : ["something_else"];
  return Array.from(
    new Set(populatedRoles.map(normalizeOnboardingSuggestionRole)),
  );
}

function interleaveOnboardingSuggestionPrompts({
  roles,
  promptsByRole,
  limit = MAX_ONBOARDING_SUGGESTION_PROMPTS,
}: {
  roles: readonly string[];
  promptsByRole: Record<
    OnboardingSuggestionRole,
    readonly OnboardingSuggestionPrompt[]
  >;
  limit?: number;
}): OnboardingSuggestionPrompt[] {
  const promptLists = normalizeOnboardingSuggestionRoles(roles).map(
    (role) => promptsByRole[role],
  );
  const nextIndexes = promptLists.map(() => 0);
  const selectedPrompts: OnboardingSuggestionPrompt[] = [];
  const seenPrompts = new Set<OnboardingSuggestionPrompt>();

  for (const [listIndex, prompts] of promptLists.entries()) {
    const prompt = prompts[nextIndexes[listIndex]];
    nextIndexes[listIndex] += 1;
    if (prompt && !seenPrompts.has(prompt)) {
      seenPrompts.add(prompt);
      selectedPrompts.push(prompt);
      if (selectedPrompts.length >= limit) {
        return selectedPrompts;
      }
    }
  }

  while (selectedPrompts.length < limit) {
    let addedPrompt = false;
    for (let listIndex = 0; listIndex < promptLists.length; listIndex += 1) {
      const prompt = promptLists[listIndex][nextIndexes[listIndex]];
      nextIndexes[listIndex] += 1;
      if (prompt && !seenPrompts.has(prompt)) {
        seenPrompts.add(prompt);
        selectedPrompts.push(prompt);
        addedPrompt = true;
        if (selectedPrompts.length >= limit) {
          break;
        }
      }
    }
    if (!addedPrompt) {
      break;
    }
  }

  return selectedPrompts;
}
