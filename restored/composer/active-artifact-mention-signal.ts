// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import {
  _appScopeC as createDerivedSignal,
  appScopeUnderscore,
} from "../boundaries/app-scope";
import { composerDraftTextAtom } from "./composer-atoms";
import { composerScope } from "./composer-scope-runtime";
import { getComposerArtifactMentionKind } from "./artifact-mention";

export { getComposerArtifactMentionKind } from "./artifact-mention";
export type { ComposerArtifactKind } from "./artifact-mention";

export const artifactMentionPickerActivatedSignal = appScopeUnderscore(
  composerScope,
  false,
);

export const hasActiveComposerArtifactMentionSignal = createDerivedSignal(
  composerScope,
  ({ get }) =>
    Boolean(get<boolean>(artifactMentionPickerActivatedSignal)) &&
    getComposerArtifactMentionKind(get(composerDraftTextAtom)) != null,
);

export function initActiveComposerArtifactMentionSignalChunk(): void {}
