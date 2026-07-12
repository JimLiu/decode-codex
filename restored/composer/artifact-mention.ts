// Pure artifact-mention parsing extracted from the current composer state module.
export type ComposerArtifactKind =
  | "document"
  | "presentation"
  | "spreadsheet"
  | "google-docs"
  | "google-slides"
  | "google-sheets";

function normalizeArtifactName(name: string): ComposerArtifactKind | null {
  switch (name.toLowerCase()) {
    case "documents": return "document";
    case "presentations": return "presentation";
    case "spreadsheets": return "spreadsheet";
    case "google-docs":
    case "google-slides":
    case "google-sheets":
      return name.toLowerCase() as ComposerArtifactKind;
    default: return null;
  }
}

export function getComposerArtifactMentionKind(
  prompt: unknown,
): ComposerArtifactKind | null {
  if (typeof prompt !== "string" || prompt.length === 0) return null;
  const candidates: Array<{ index: number; name: string }> = [];
  for (const match of prompt.matchAll(/plugin:\/\/([^\s)@/]+)(?:@[^\s)]*)?/giu)) {
    candidates.push({ index: match.index, name: match[1] ?? "" });
  }
  for (const match of prompt.matchAll(
    /(?:^|[\\/])skills[\\/]([^\\/\s)]+)[\\/]skill\.md/giu,
  )) {
    candidates.push({ index: match.index, name: match[1] ?? "" });
  }
  candidates.sort((left, right) => left.index - right.index);
  let result: ComposerArtifactKind | null = null;
  for (const candidate of candidates) {
    result = normalizeArtifactName(candidate.name) ?? result;
  }
  return result;
}
