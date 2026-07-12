// Restored from ref/webview/assets/local-conversation-page-BU8CFfWN.js

export type GitOrigin = {
  commonDir?: string | null;
  dir: string;
  root: string;
};

export type WorkspaceRepository = {
  id: string;
  runtimeWorkspaceRoots: string[];
  [key: string]: unknown;
};

export function resolveRuntimeWorkspaceRoots({
  cwd,
  runtimeWorkspaceRoots,
}: {
  cwd?: string | null;
  runtimeWorkspaceRoots?: readonly string[] | null;
}): string[] {
  if (runtimeWorkspaceRoots != null) return [...runtimeWorkspaceRoots];
  return cwd == null ? [] : [cwd];
}

export function createWorkspaceRepositoryId(
  hostId: string,
  repositoryRoot: string,
): string {
  return JSON.stringify([hostId, repositoryRoot]);
}

export function groupWorkspaceRootsByRepository<T extends object>({
  createRepository,
  hostId,
  origins,
  workspaceRoots,
}: {
  createRepository: (options: { hostId: string; root: string }) => T;
  hostId: string;
  origins: readonly GitOrigin[];
  workspaceRoots: readonly string[];
}): Array<T & WorkspaceRepository> {
  const originByDirectory = new Map(
    origins.map((origin) => [origin.dir, origin]),
  );
  const repositories = new Map<string, T & WorkspaceRepository>();

  for (const workspaceRoot of workspaceRoots) {
    const origin = originByDirectory.get(workspaceRoot);
    if (origin?.commonDir == null) continue;

    const repositoryId = createWorkspaceRepositoryId(hostId, origin.root);
    const existingRepository = repositories.get(repositoryId);
    if (existingRepository != null) {
      existingRepository.runtimeWorkspaceRoots.push(workspaceRoot);
      continue;
    }

    repositories.set(repositoryId, {
      ...createRepository({ hostId, root: origin.root }),
      id: repositoryId,
      runtimeWorkspaceRoots: [workspaceRoot],
    });
  }

  return [...repositories.values()];
}
