// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
export type SidebarConnectionGroup = {
  hostDisplayName?: string;
  hostId?: string;
  key: string;
  kind: string;
  threadKeys: string[];
};

export function preserveEqualConnectionGroups(
  previous: SidebarConnectionGroup[],
  next: SidebarConnectionGroup[],
): SidebarConnectionGroup[] {
  if (previous.length !== next.length) return next;
  for (let index = 0; index < next.length; index += 1) {
    const previousGroup = previous[index];
    const nextGroup = next[index];
    if (
      previousGroup == null ||
      nextGroup == null ||
      previousGroup.key !== nextGroup.key ||
      previousGroup.kind !== nextGroup.kind ||
      previousGroup.hostId !== nextGroup.hostId ||
      previousGroup.hostDisplayName !== nextGroup.hostDisplayName ||
      previousGroup.threadKeys.length !== nextGroup.threadKeys.length ||
      previousGroup.threadKeys.some(
        (threadKey, threadIndex) =>
          threadKey !== nextGroup.threadKeys[threadIndex],
      )
    ) {
      return next;
    }
  }
  return previous;
}
